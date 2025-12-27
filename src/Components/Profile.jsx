import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

const Profile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?._id;

  const [profileData, setProfileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:5001/api/profile/${userId}`)
      .then(res => setProfileData(res.data))
      .catch(err => console.error("Profile error:", err));
  }, [userId]);

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5001/api/profile/${userId}`,
        profileData
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      setProfileData(res.data.user);
      setIsEditing(false);
      alert("Profile updated");
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  if (!profileData) return <p>Loading...</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-row">
          <label>Name:</label>
          {isEditing ? (
            <input
              value={profileData.name}
              onChange={(e) =>
                setProfileData({ ...profileData, name: e.target.value })
              }
            />
          ) : (
            <span>{profileData.name}</span>
          )}
        </div>

        <div className="profile-row">
          <label>Email:</label>
          <span>{profileData.email}</span>
        </div>

        <div className="profile-row">
          <label>Department:</label>
          {isEditing ? (
            <input
              value={profileData.department || ""}
              onChange={(e) =>
                setProfileData({
                  ...profileData,
                  department: e.target.value
                })
              }
            />
          ) : (
            <span>{profileData.department || "Not set"}</span>
          )}
        </div>

        <div className="profile-row">
          <label>Role:</label>
          <span>{profileData.role}</span>
        </div>

        <div className="button-row">
          {isEditing ? (
            <button onClick={handleSave}>Save</button>
          ) : (
            <button onClick={() => setIsEditing(true)}>Edit</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
