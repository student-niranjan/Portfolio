import { useState } from "react";
import { registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    address: "",
    avatar: null,
    coverImage: null,
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setFormData({ ...formData, [e.target.name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    Object.keys(formData).forEach((key) => form.append(key, formData[key]));
    await registerUser(form);
    alert("✅ Registered successfully!");
    navigate("/login");
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit}>
         <h2>Register</h2>
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="username" placeholder="Username" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="address" placeholder="Address" onChange={handleChange} />

        <label>Avatar:</label>
        <input type="file" name="avatar" onChange={handleChange} />

        <label>Cover Photo:</label>
        <input type="file" name="coverImage" onChange={handleChange} />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
