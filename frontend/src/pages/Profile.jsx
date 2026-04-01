import React, { useEffect, useState } from "react";
import "../styles/Profile.css";

const backendURL = "http://localhost:5000";

const Profile = () => {
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profilePic: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    setFormData({
      name: storedUser?.name || "",
      email: storedUser?.email || "",
      profilePic: storedUser?.profilePic || "",
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setSelectedImage(e.target.files[0]);
  };

  const handleDeleteImage = () => {
    setFormData({ ...formData, profilePic: "" });
    setSelectedImage(null);
  };

  // ✅ Update Profile
  const handleUpdateProfile = async () => {
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);

      if (selectedImage) {
        data.append("profilePic", selectedImage);
      }

      const res = await fetch(`${backendURL}/api/auth/update-profile`, {
        method: "PUT",
        body: data,
      });

      const result = await res.json();

      if (!res.ok) {
        setMessage(result.message || "Update failed");
        return;
      }

      localStorage.setItem("user", JSON.stringify(result.user));
      setUser(result.user);

      setMessage("Profile updated successfully ✅");
    } catch {
      setMessage("Something went wrong");
    }
  };

  // ✅ Change Password
  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage("Passwords do not match ❌");
      return;
    }

    try {
      const res = await fetch(`${backendURL}/api/auth/change-password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordData),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Password change failed");
        return;
      }

      setMessage("Password updated successfully 🔒");
    } catch {
      setMessage("Error updating password");
    }
  };

  if (!user) return <div>Loading...</div>;

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div>

      {/* ===== PROFILE CONTAINER ===== */}
      <div className="profile-container">
        <h2>Public Profile</h2>

        {/* AVATAR */}
        <div className="profile-header">
          <div className="profile-avatar">
            {formData.profilePic ? (
              <img
                src={`${backendURL}/${formData.profilePic}`}
                alt="profile"
              />
            ) : (
              <div className="avatar">{initials}</div>
            )}
          </div>

          <div className="profile-actions">
            <label className="btn primary-btn">
              Change picture
              <input type="file" hidden onChange={handleImageChange} />
            </label>

            <button className="btn secondary-btn" onClick={handleDeleteImage}>
              Delete picture
            </button>
          </div>
        </div>

        {/* FORM */}
        <div className="profile-section">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Role</label>
          <input type="text" value={user.role} disabled />
        </div>

        <button className="save-btn" onClick={handleUpdateProfile}>
          Save Changes
        </button>

        {message && <p className="message">{message}</p>}
      </div>

      {/* ===== PASSWORD SECTION (SEPARATE CONTAINER) ===== */}
      <div className="password-container">
        <h3>Change Password</h3>

        <div className="password-section">
          <input
            type="password"
            name="oldPassword"
            placeholder="Old Password"
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                oldPassword: e.target.value,
              })
            }
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                newPassword: e.target.value,
              })
            }
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                confirmPassword: e.target.value,
              })
            }
          />

          <button className="save-btn" onClick={handleChangePassword}>
            Update Password
          </button>
        </div>
      </div>

    </div>
  );
};

export default Profile;