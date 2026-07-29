import axios from "axios";

// Axios instance for VIDEO routes
const VIDEO_API = axios.create({
  baseURL: "http://localhost:5000/api/v1/video",
  withCredentials: true, // Send cookies (accessToken)
});

// Fetch basic data
export const fetchData = () => VIDEO_API.get("/fetchdata");

export default VIDEO_API;
