import { useEffect, useState } from "react";
import { getCurrentUser, updateUser } from "../api/userAPI";
import axios from "axios";
import './Profile.css';

export default function Profile({ user, setUser, username }) {
  const [edit, setEdit] = useState(false);
  const [formData, setFormData] = useState({ avatar: null, coverImage: null });
  const [channel, setChannel] = useState(null);
  const [loadingChannel, setLoadingChannel] = useState(true);
  const [channelError, setChannelError] = useState("");

  // ✅ Fetch current user if not already in state
  useEffect(() => {
    const fetchUser = async () => {
      if (!user) {
        try {
          const res = await getCurrentUser();
          const currentUser = res.data.data; // ApiResponse wrapper
          setUser(currentUser);
        } catch (err) {
          console.error("Failed to fetch user:", err);
        }
      }
    };
    fetchUser();
  }, [user, setUser]);

  // ✅ Fetch channel info for this username
  useEffect(() => {
    const fetchChannel = async () => {
      if (!username) return;
      try {
        setLoadingChannel(true);
        const res = await axios.get(`/api/channel/${username}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // if using auth
          },
        });
        setChannel(res.data.data); // Assuming ApiResponse wrapper
      } catch (err) {
        console.error("Failed to fetch channel:", err);
        setChannelError(err.response?.data?.message || "Failed to fetch channel");
      } finally {
        setLoadingChannel(false);
      }
    };
    fetchChannel();
  }, [username]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.files[0] });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = new FormData();
    Object.keys(formData).forEach((key) => form.append(key, formData[key]));
    try {
      const res = await updateUser(form);
      const updatedUser = res.data.data; // ApiResponse wrapper
      setUser(updatedUser);
      setEdit(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  if (!user) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading profile...</p>;

  return (
    <div className="profile-card">
      {/* Cover and Avatar */}
      <div className="relative">
        <img src={user.coverImage} alt="cover" className="cover-photo" />
        <img src={user.avatar} alt="avatar" className="avatar-photo" />
      </div>

      {/* Profile Details */}
      <div className="profile-details">
        <h2>{user.name}</h2>
        <p>{user.email}</p>

        {edit ? (
          <form onSubmit={handleUpdate} className="profile-form">
            <label>Change Avatar:</label>
            <input type="file" name="avatar" onChange={handleChange} />
            <label>Change Cover Photo:</label>
            <input type="file" name="coverImage" onChange={handleChange} />
            <button type="submit" className="save-btn">Save Changes</button>
          </form>
        ) : (
          <button onClick={() => setEdit(true)} className="edit-btn">
            Edit Profile
          </button>
        )}

        {/* Channel Info */}
        <div className="channel-info" style={{ marginTop: "20px" }}>
          {loadingChannel ? (
            <p>Loading channel info...</p>
          ) : channelError ? (
            <p style={{ color: "red" }}>{channelError}</p>
          ) : channel ? (
            <div>
              <p><strong>Subscribers:</strong> {channel.subcribercount}</p>
              <p><strong>Channels Subscribed To:</strong> {channel.channelTosubcribed}</p>
              <p><strong>Subscription Status:</strong> {channel.isSubcribed ? "You are subscribed" : "Not subscribed"}</p>
            </div>
          ) : (
            <p>No channel info available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
