import { asyncHandler  } from "../utils/aynchandler.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import { User } from "../models/model.js";
import{History} from "../models/History.model.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import { Apierror } from "../utils/Apierror.js";
const generateAccessTokenAndReferenceToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Apierror(404, "User not found");
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    console.log("Access Token:", accessToken ? "✅ generated" : "❌ missing");
    console.log("Refresh Token:", refreshToken ? "✅ generated" : "❌ missing");

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    console.error("❌ Token generation error:", error); // log full error
    throw new Apierror(
      500,
      "Something went wrong while generating the accessToken and refreshToken"
    );
  }
};


const registerUser = asyncHandler(async (req, res) => {
  const { email, name, password, address, username } = req.body;

   
  // ✅ Check if all required fields exist
  if ([name, email, password, address, username].some((val) => !val || val.trim() === "")) {
    throw new Apierror(400, "All fields are required");
  }

  // ✅ Check if user already exists
  const existUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existUser) {
    throw new Apierror(409, "User with this email or username already exists");
  }

  // ✅ Get file paths
  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  console.log(avatarLocalPath);
  const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
  console.log(coverImageLocalPath);

  if (!avatarLocalPath) {
    throw new Apierror(400, "Avatar is required");
  }

  // ✅ Upload files to Cloudinary
  const avatar = await uploadOnCloudinary(avatarLocalPath);
  const coverImage = coverImageLocalPath ? await uploadOnCloudinary(coverImageLocalPath) : null;

  if (!avatar) {
    throw new Apierror(400, "Avatar upload failed");
  }

  // ✅ Create new user
  const user = await User.create({
    name,
    username: username.toLowerCase(),
    password,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    address,
  });

  // ✅ Return response without password
  const createdUser = await User.findById(user._id).select("-password");
  if (!createdUser) {
    throw new Apierror(500, "Something went wrong while registering the user");
  }

  return res.status(201).json(
    new ApiResponse(201, createdUser, "User registered successfully ✅")
  );
});
  
const login = asyncHandler(async(req,res)=>{
  const{username,password,email}= req.body;

  if (!(username || email)){
    throw new Apierror(400,"username or password is requird")
  }

  const user = await User.findOne({$or:[{username},{email}]})
  if (!user){
    throw new Apierror(404,"User doesnot exidt") 
  }

  const isPasswordvalid =  await user.isPasswordCorrect(password)
  if(!isPasswordvalid){
    throw new Apierror(401,"password not valid")
  }

  // ✅ generate tokens (no .select here!)
  const {accessToken,refreshToken}= await generateAccessTokenAndReferenceToken(user._id);

  // ✅ fetch safe user
  const loggeduser = await User.findById(user._id).select("-password -refreshToken");

  const options={
    httpOnly:true,
    secure:process.env.NODE_ENV === "production"
  }

  return res
    .status(200)
    .cookie("accessToken",accessToken,options)     // ✅ fixed .cookie()
    .cookie("refreshToken",refreshToken,options) // ✅ fixed refresh
    .json(
      new ApiResponse(
        200,
        {
          user:loggeduser,accessToken:accessToken,refreshToken:refreshToken
        },
        "user loggedIn scessfully"
      )
    )
})


const logout= asyncHandler(async(req,res)=>{
  await User.findByIdAndUpdate(
    req.user._id,
    { $set:{ refreshToken:""}},
    { new:true }
  )

  const options={
    httpOnly:true,
    secure:process.env.NODE_ENV === "production"
  }

  return res
    .status(200)
    .clearCookie("accessToken",options)       // ✅ fixed .clearCookie()
    .clearCookie("refreshToken",options)   // ✅ fixed .clearCookie()
    .json(new ApiResponse(200,{},"user laogout sucessfully"))
})

const changeCurrentPassword = asyncHandler(async (req, res) => {
  const { newPassword, oldPassword, confirmPassword } = req.body;

  // 1. Check all fields
  if (!newPassword || !oldPassword || !confirmPassword) {
    throw new Apierror(400, "All fields are required");
  }

  // 2. Check new password and confirm password match
  if (newPassword !== confirmPassword) {
    throw new Apierror(400, "New password and confirm password do not match");
  }

  // 3. Get current user
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new Apierror(404, "User not found");
  }

  // 4. Check old password
  const valid = await user.isPasswordCorrect(oldPassword);
  if (!valid) {
    throw new Apierror(401, "Invalid old password");
  }

  // 5. Update password
  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  // 6. Respond
  return res.status(200).json(new ApiResponse(200, "Password successfully changed"));
});


const currentUser=asyncHandler(async(req,res)=>{
  res.status(200)
  .json(new ApiResponse(200,req.user))
})


const updateUseraccount =asyncHandler(async(req,res)=>{
  const{name,email} =req.body
if(!name||!email){
  throw new Apierror(400,"not exists")
}
const user = await User.findByIdAndUpdate(req.user?._id,{
  $set:{
    name,
    email

  }
},{
  new:true
}).select("-password")

return res 
.status(200)
.json(
  new ApiResponse(200,user,"Account details is sucessfully updated")

)

})

const getuserChannel=asyncHandler(async(req,res)=>{

  const {username} = req.params
  if (!username?.trim()){
    throw new Apierror(400,"No username")
  }
   const channel = await User.aggregate([{
    $match:{
      username:username
    }},
    {$lookup:{
      from:"subcribes",
      localField:"_id",
      foreignField:"channel",
      as: "subcribers"
    }},
    {$lookup:{
      from:"subcribes",
      localField:"_id",
      foreignField:"subcriber",
      as: "subcribersto"
    }},
    {$addFields:{
      subcribercount:{
        $size:"$subcribers"
      },
      channelTosubcribed:{
        $size:"$subcribersto"
      },
      isSubcribed:{
        $cond:{
          if:{
            $in:[
              req.user?._id,"$subcribers.subcriber"
            ]
          },
          then:true,
          else:false
        }
      }}
    },
    {
      $project:{
      name:1,
      username:1,
      subcribercount:1,
      channelTosubcribed:1,
      avatar:1,
      coverimage:1,
      email:1

    }}
  ])

  if(!channel?.length){
    throw Apierror(403,"channel soesnot exist")
  }

  return res.status(200)
  .json(200,channel[0],"user channel featched sucessfully")


})

const addwatcHistory=asyncHandler(async(req,res)=>{
  const { action } = req.body;
  const userId = req.user?._id; // from token (auth middleware)

  if (!userId) {
    throw new Apierror(401, "Unauthorized user");
  }

  if (!action) {
    throw new Apierror(400, "Action type is required");
  }

  const history = await History.create({
    user: userId,
    action
  });

  return res
    .status(201)
    .json(new ApiResponse(201, history, "History recorded successfully"));
});

const getWatchHistory = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  if (!userId) {
    throw new Apierror(401, "Unauthorized user");
  }

  const history = await History.find({ user: userId })
    .populate("user", "name email") // optional
    .sort({ timestamp: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, history, "History fetched successfully"));
});


export { registerUser,login,logout,currentUser,updateUseraccount ,changeCurrentPassword,getuserChannel,addwatcHistory,getWatchHistory};


