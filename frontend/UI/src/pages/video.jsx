import React, { useEffect, useState } from "react";
import { getAllVideos, uploadVideo, videoDelete } from "../api/userAPI";
import "./video.css";

const VideoGallery = () => {
  const [videos, setVideos] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // ✅ Fetch all videos
  const fetchVideos = async () => {
    try {
      const res = await getAllVideos();
      setVideos(res.data.data || []); // your backend returns { data: [...] }
    } catch (err) {
      console.error("Error fetching videos:", err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // ✅ Upload video
  const handleUpload = async () => {
    if (!selectedFile) return alert("Select a video first!");
    if (!title.trim() || !description.trim())
      return alert("Please enter a title and description.");

    const formData = new FormData();
    formData.append("video", selectedFile); // must match backend multer field
    formData.append("title", title);
    formData.append("description", description);

    setLoading(true);
    try {
      await uploadVideo(formData);
      alert("🎉 Video uploaded successfully!");
      fetchVideos();
      setSelectedFile(null);
      setTitle("");
      setDescription("");
      document.querySelector("input[type=file]").value = "";
    } catch (err) {
      const message = err.response?.data?.message || "Upload failed!";
      console.error("Error uploading video:", message);
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete video
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;
    try {
      await videoDelete(id);
      alert("🗑️ Video deleted!");
      fetchVideos();
    } catch (err) {
      const message = err.response?.data?.message || "Error deleting video!";
      console.error(message);
      alert(message);
    }
  };

  return (
    <div className="video-gallery">
      <h2>🎬 Video Gallery</h2>

      {/* Upload Section */}
      <div className="upload-section">
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />

        <input
          type="text"
          placeholder="Enter video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter video description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button onClick={handleUpload} disabled={loading || !selectedFile}>
          {loading ? "Uploading..." : "Upload Video"}
        </button>
      </div>

      {/* Video List */}
      <div className="video-list">
        {videos.length === 0 ? (
          <p>No videos available. Upload one!</p>
        ) : (
          videos.map((video) => (
            <div
              key={video._id}
              className="video-card"
              onClick={() => setSelectedVideo(video)}
            >
              <video src={video.url} controls={false} />
              <div className="video-card-footer">
                <span className="video-title">
                  {video.title || "Untitled Video"}
                </span>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(video._id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="video-modal" onClick={() => setSelectedVideo(null)}>
          <div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={selectedVideo.url} controls autoPlay />
            <button className="close-btn" onClick={() => setSelectedVideo(null)}>
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoGallery;
