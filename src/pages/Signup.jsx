import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = () => {

    // Required fields validation
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.email ||
      !formData.password
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Save user data
    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    // Navigate to account page
    navigate("/account");
  };

  return (
    <div className="container">
      <div className="signup-content">
        <div>

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button></div>

        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <div className="form-group">
          <label>Full Name*</label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Marry Doe"
          />
        </div>

        <div className="form-group">
          <label>Phone number*</label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="9876543210"
          />
        </div>

        <div className="form-group">
          <label>Email address*</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />
        </div>

        <div className="form-group">
          <label>Password*</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="******"
          />
        </div>

        <div className="form-group">
          <label>Company name</label>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company"
          />
        </div>

        <div className="agency-section">

          <p>Are you an Agency?*</p>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                value="Yes"
                checked={formData.agency === "Yes"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    agency: e.target.value,
                  })
                }
              />

              Yes
            </label>

            <label>
              <input
                type="radio"
                value="No"
                checked={formData.agency === "No"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    agency: e.target.value,
                  })
                }
              />

              No
            </label>

          </div>

        </div>

        <button
          className="primary-btn create-btn"
          onClick={handleSubmit}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}

export default Signup;