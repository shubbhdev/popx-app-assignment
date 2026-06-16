import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found. Please create an account first.");
      navigate("/signup");
      return;
    }

    if (
      email === user.email &&
      password === user.password
    ) {
      alert("Login Successful!");
      navigate("/account");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="container">
      <div>

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button></div>

      <div className="login-content">

        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
          style={{
            background:
              email && password
                ? "#6C25FF"
                : "#CBCBCB",
            cursor:
              email && password
                ? "pointer"
                : "not-allowed",
          }}
          disabled={!email || !password}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;