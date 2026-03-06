import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Assets/login.css";

function Login() {

  const [isSignup, setIsSignup] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/auth/login",
        null,
        {
          params: {
            username: username,
            password: password
          }
        }
      );

      setMessage(response.data);

      if (response.data === "Login successful") {
        navigate("/dashboard");
      }

    } catch (error) {
      setMessage("Login Failed");
    }
  };

  // SIGNUP FUNCTION
  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/auth/register",
        {
          username: username,
          password: password
        }
      );

      setMessage(response.data);
      setIsSignup(false); // go back to login

    } catch (error) {
      setMessage("Signup Failed");
    }
  };

  return (
    <div className="login-container">

      <h2>Ocean View Resort</h2>

      {isSignup ? <h3>Create Account</h3> : <h3>Login</h3>}

      <form onSubmit={isSignup ? handleSignup : handleLogin}>

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          {isSignup ? "Sign Up" : "Login"}
        </button>

      </form>

      {message && <p>{message}</p>}

      <p>
        {isSignup ? "Already have an account?" : "Don't have an account?"}

        <button
          className="toggle-btn"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Login" : "Sign Up"}
        </button>
      </p>

    </div>
  );
}

export default Login;