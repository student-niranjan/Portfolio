import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    console.log("File uploaded successfully:", response.url);
    
    fs.unlinkSync(localFilePath); // delete local file
    return response;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    return null;
  }
};

const uploadOnCloudinaryvideo = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "video", // ✅ must be video
      folder: "videos", 
      eager:[{
        width: 300,
      height: 200,
      crop: "fill",
      gravity: "auto",
      format: "jpg",    // ✅ generate thumbnail as image
      start_offset: "5" // ✅ capture frame at 5 seconds
      }]      // optional: save inside videos folder
    });
    console.log("Video uploaded successfully:", response.url);
    fs.unlinkSync(localFilePath); // delete after upload
    return response;              // ✅ return response
  } catch (error) {
    console.error("Cloudinary video upload error:", error);
    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    return null;
  }
};


const deleteVideo = async (public_id) => {
  try {
    const result = await cloudinary.uploader.destroy(public_id, {
      resource_type: "video",  // ✅ required for videos
    });
    console.log("Cloudinary delete result:", result);
    return result;
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    throw error; // ❌ don’t silently swallow errors
  }
};



export { uploadOnCloudinary, uploadOnCloudinaryvideo,deleteVideo };
