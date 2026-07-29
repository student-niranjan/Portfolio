import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/aynchandler.js";
import  ApiError from "../utils/Apierror.js";
import { Video } from "../models/video.model.js";
import { uploadOnCloudinaryvideo,deleteVideo} from "../utils/cloudinary.js";

const getVideo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  console.log(title, description);

  // Validate input
  if ([title, description].some(val => !val || val.trim() === "")) {
    throw new ApiError(401, "All fields are required");
  }

  // Check if video already exists
  const existvideo = await Video.findOne({ title });
  if (existvideo) {
    throw new ApiError(402, "Video already exists");
  }

  // Get video file path from multer
  const videopath = req.file?.path;   // ✅ single("video") gives req.file
  if (!videopath) {
    throw new ApiError(403, "Video file is required");
  }

  // Upload to Cloudinary
  const videocloud = await uploadOnCloudinaryvideo(videopath);
  if (!videocloud) {
    throw new ApiError(404, "Cloudinary upload failed");
  }

  const thumbnail=videocloud.eager?.[0]?.secure_url||null;

  // Save to DB
  const video = await Video.create({
    title,
    description,
    url: videocloud.secure_url,
    thumbnail,
    duration: Math.floor(videocloud.duration), // store duration in seconds
    public_id: videocloud.public_id
  });

  return res
    .status(201)
    .json(new ApiResponse(201, video, "Video uploaded successfully"));
});

const getAllVideos = asyncHandler(async (req, res) => {
  const videos = await Video.find().sort({ createdAt: -1 }); // latest first
  return res
    .status(200)
    .json(new ApiResponse(200, videos, "Videos fetched successfully"));
});

const videoDelete = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // 1. Validate id
  if (!id) {
    throw new ApiError(400, "Video id is required");
  }

  // 2. Find video in DB
  const vid = await Video.findById(id);
  if (!vid) {
    throw new ApiError(404, "Video not found");
  }

  // 3. Delete from Cloudinary
  if (vid.public_id) {
    await deleteFromCloudinary(vid.public_id, "video"); // ✅ utility function
  }

  // 4. Delete from DB
  await Video.findByIdAndDelete(id);

  // 5. Send Response
  return res
    .status(200)
    .json(new ApiResponse(200, null, "Video deleted successfully"));
});

export { getVideo,getAllVideos,videoDelete };
