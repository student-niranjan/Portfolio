import axios from "axios";

// ---------------- USER API ----------------

const USER_API = axios.create({
  baseURL: "http://localhost:5000/api/v1/user",
  withCredentials: true,
});

// ---------------- VIDEO API ----------------

const VIDEO_API = axios.create({
  baseURL: "http://localhost:5000/api/v1/video",
  withCredentials: true,
});

// ================= USER =================

export const registerUser = (formData) =>
  USER_API.post("/register", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const loginUser = (data) => USER_API.post("/login", data);

export const logoutUser = () => USER_API.post("/logout");

export const getCurrentUser = () => USER_API.get("/current");

export const updateUser = (formData) =>
  USER_API.put("/update", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getHistory = () => USER_API.get("/getWatchHistory");

export const addToHistory = (action) =>
  USER_API.post("/add", { action });

// ================= VIDEO =================

export const uploadVideo = (formData) =>
  VIDEO_API.post("/getvideo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getAllVideos = () =>
  VIDEO_API.get("/getAllVideos");

export const videoDelete = (id) =>
  VIDEO_API.delete(`/videoDelete/${id}`);

export const fetchData = () =>
  VIDEO_API.get("/fetchdata");