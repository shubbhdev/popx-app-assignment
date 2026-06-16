import { useNavigate } from "react-router-dom";
import { useState } from "react";
import defaultProfile from "../assets/profile.png";

function Account() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [profileImage, setProfileImage] = useState(
    user.profileImage || defaultProfile
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        const updatedImage = reader.result;

        setProfileImage(updatedImage);

        const updatedUser = {
          ...user,
          profileImage: updatedImage,
        };

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );
      };

      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="account-content">

        <button
          className="account-back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <h1>Account Settings</h1>

        <div className="profile-section">

          <div className="profile-container">

            <img
              src={profileImage}
              alt="Profile"
              className="profile-image"
            />

            <label
              htmlFor="profile-upload"
              className="camera-icon"
            >
              📷
            </label>

            <input
              type="file"
              id="profile-upload"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />

          </div>

          <div className="user-info">
            <h2>{user.fullName || "Marry Doe"}</h2>

            <p>{user.email || "marry@gmail.com"}</p>
          </div>
        </div>

        <div className="account-details">
          <p>
            <strong>Phone:</strong>{" "}
            {user.phone || "N/A"}
          </p>

          <p>
            <strong>Company:</strong>{" "}
            {user.company || "NA"}
          </p>

          <p>
            <strong>Agency:</strong>{" "}
            {user.agency || "No"}
          </p>
        </div>
        <div className="logout-container">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button></div>

      </div>
    </div>
  );
}

export default Account;