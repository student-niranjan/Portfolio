import axios from "axios";

// ✅ Axios instance with base URL and credentials
const API = axios.create({
  baseURL: "http://localhost:5000/api/v1/user", // Backend URL
  withCredentials: true,                         // Send cookies automatically
});

// ------------------- Auth APIs -------------------

// Register a new user (supports avatar & cover image)
export const registerUser = (formData) =>
  API.post("/register", formData, {
    headers: { "Content-Type": "multipart/form-data" }, // Required for files
  });

// Login user with username/email + password
export const loginUser = (data) => API.post("/login", data);

// Logout user (clears cookies on backend)
export const logoutUser = () => API.post("/logout");

// Get current logged-in user (reads accessToken from cookies)
export const getCurrentUser = () => API.get("/current");

// Update user profile (supports avatar/cover image uploads)
export const updateUser = (formData) =>
  API.put("/update", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

 // Get all history for logged-in user
export const getHistory = () => API.get("/getWatchHistory");

// Add a history entry (e.g., visit or create profile)
export const addToHistory = (action) =>
  API.post(
    "/add",
    { action },
    {
      headers: { "Content-Type": "application/json" },
    }
  );
// Upload a video (single file)
export const uploadVideo = (formData) =>
  API.post("/getvideo", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Get all videos
export const getAllVideos = () => API.get("/getAllVideos");

// Delete a specific video
export const videoDelete = (id) => API.delete(`/videoDelete/${id}`);
