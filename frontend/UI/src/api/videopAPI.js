import axios from "axios";

// Axios instance for VIDEO routes
const VIDEO_API = axios.create({
  baseURL: "https://portfolio-o8r8.onrender.com/api/v1/video",
  withCredentials: true,
});

// Fetch basic data
export const fetchData = () => VIDEO_API.get("/fetchdata");

export default VIDEO_API;
