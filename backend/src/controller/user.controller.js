import { asyncHandler } from "../utils/aynchandler.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { User } from "../models/model.js";
import { History } from "../models/History.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import ApiError from "../utils/Apierror.js";

const generateAccessTokenAndReferenceToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while generating access & refresh token"
    );
  }
};

// REGISTER USER
const registerUser = asyncHandler(async (req, res) => {
  const { email, name, password, address, username } = req.body;

  if ([name, email, password, address, username].some((v) => !v?.trim())) {
    throw new ApiError(400, "All fields are required");
  }

  const existUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existUser) {
    throw new ApiError(409, "User with this email or username already exists");
  }

  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar is required");
  }

  const avatar = await uploadOnCloudinary(avatarLocalPath);
  const coverImage = coverImageLocalPath
    ? await uploadOnCloudinary(coverImageLocalPath)
    : null;

  if (!avatar) throw new ApiError(400, "Avatar upload failed");

  const user = await User.create({
    name,
    username: username.toLowerCase(),
    password,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    address,
  });

  const createdUser = await User.findById(user._id).select("-password");

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User registered successfully"));
});

// LOGIN USER
const login = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!(username || email)) {
    throw new ApiError(400, "username or email is required");
  }

  const user = await User.findOne({ $or: [{ username }, { email }] });

  if (!user) throw new ApiError(404, "User does not exist");

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) throw new ApiError(401, "Invalid password");

  const { accessToken, refreshToken } =
    await generateAccessTokenAndReferenceToken(user._id);

  const loggedUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  return res
    .status(200)
    .cookie("accessToken", accessToken, { httpOnly: true })
    .cookie("refreshToken", refreshToken, { httpOnly: true })
    .json(
      new ApiResponse(200, { user: loggedUser, accessToken, refreshToken }, "Login successful")
    );
});

// LOGOUT
const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $set: { refreshToken: "" },
  });

  return res
    .status(200)
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json(new ApiResponse(200, {}, "Logout successful"));
});

// CHANGE PASSWORD
const changeCurrentPassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;

  if (!oldPassword || !newPassword || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }

  if (newPassword !== confirmPassword) {
    throw new ApiError(400, "New password and confirm password do not match");
  }

  const user = await User.findById(req.user._id).select("+password");
  if (!user) throw new ApiError(404, "User not found");

  const isOldCorrect = await user.isPasswordCorrect(oldPassword);
  if (!isOldCorrect) throw new ApiError(401, "Old password incorrect");

  if (oldPassword === newPassword) {
    throw new ApiError(400, "New password cannot be same as old password");
  }

  user.password = newPassword;
  await user.save();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password updated successfully"));
});

// CURRENT USER
const currentUser = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, req.user));
});

// UPDATE ACCOUNT
const updateUseraccount = asyncHandler(async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) throw new ApiError(400, "Name and email required");

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { name, email } },
    { new: true }
  ).select("-password");

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Account updated successfully"));
});

// USER CHANNEL
const getuserChannel = asyncHandler(async (req, res) => {
  const { username } = req.params;

  if (!username?.trim()) throw new ApiError(400, "Username is required");

  const channel = await User.aggregate([
    { $match: { username } },
    {
      $lookup: {
        from: "subcribes",
        localField: "_id",
        foreignField: "channel",
        as: "subcribers",
      },
    },
    {
      $lookup: {
        from: "subcribes",
        localField: "_id",
        foreignField: "subcriber",
        as: "subcribersto",
      },
    },
    {
      $addFields: {
        subcribercount: { $size: "$subcribers" },
        channelTosubcribed: { $size: "$subcribersto" },
        isSubcribed: {
          $in: [req.user?._id, "$subcribers.subcriber"],
        },
      },
    },
    {
      $project: {
        name: 1,
        username: 1,
        subcribercount: 1,
        channelTosubcribed: 1,
        avatar: 1,
        coverImage: 1,
        email: 1,
      },
    },
  ]);

  if (!channel.length) throw new ApiError(404, "Channel does not exist");

  return res
    .status(200)
    .json(new ApiResponse(200, channel[0], "Channel fetched successfully"));
});

// ADD WATCH HISTORY
const addwatcHistory = asyncHandler(async (req, res) => {
  const { action } = req.body;
  const userId = req.user?._id;

  if (!userId) throw new ApiError(401, "Unauthorized");
  if (!action) throw new ApiError(400, "Action is required");

  const history = await History.create({
    user: userId,
    action,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, history, "History recorded"));
});

// GET WATCH HISTORY
const getWatchHistory = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  if (!userId) throw new ApiError(401, "Unauthorized");

  const history = await History.find({ user: userId }).sort({ timestamp: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, history, "History fetched"));
});

// FETCH DATA
const fetchdata = asyncHandler(async (req, res) => {
  const items = await User.find().select("avatar coverImage");
  return res.json(new ApiResponse(200, items));
});

export {
  registerUser,
  login,
  logout,
  currentUser,
  updateUseraccount,
  changeCurrentPassword,
  getuserChannel,
  addwatcHistory,
  getWatchHistory,
  fetchdata,
};
