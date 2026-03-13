import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo.jpeg";
import styled from "styled-components";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { registerRoute } from "../utils/apiRoutes";

const LOCALHOST_KEY = process.env.REACT_APP_LOCALHOST_KEY || "chat-user";

const Register = () => {
  const navigate = useNavigate();
  const toastOptions = {
    position: "bottom-center",
    type: "error",
    autoClose: 5000,
    pauseOnHover: true,
    theme: "dark",
  };
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  useEffect(() => {
    if (localStorage.getItem(LOCALHOST_KEY)) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleValidate = () => {
    const { password, confirmpassword, username, email } = values;
    if (password !== confirmpassword) {
      toast("Passwords must match", toastOptions);
      return false;
    }
    if (!username || !email || !password || !confirmpassword) {
      toast("All fields are required", toastOptions);
      return false;
    }
    if (username.length < 3) {
      toast("Username must be at least 3 characters", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!handleValidate()) return;
    const { email, username, password } = values;
    try {
      const { data } = await axios.post(registerRoute, {
        username,
        email,
        password,
      });
      if (data.status === false) {
        toast(data.msg, toastOptions);
      }
      if (data.status === true) {
        localStorage.setItem(LOCALHOST_KEY, JSON.stringify(data.user));
        navigate("/");
      }
    } catch (err) {
      toast("Connection error. Is the server running?", toastOptions);
    }
  };

  return (
    <>
      <FormContainer>
        <form onSubmit={handleSubmit}>
          <div className="heading">
            <img src={Logo} alt="logo" />
            <h2>Buzz Chat</h2>
          </div>
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={values.username}
            onChange={handleChange}
          />
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={values.password}
            onChange={handleChange}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            name="confirmpassword"
            value={values.confirmpassword}
            onChange={handleChange}
          />
          <button type="submit">Register</button>
          <span>
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      </FormContainer>
      <ToastContainer />
    </>
  );
};

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #131324;
  .heading {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1rem;
    img {
      height: 4rem;
      border-radius: 3rem;
    }
    h2 {
      color: #9a86f3;
      font-size: 2rem;
    }
  }
  form {
    width: 350px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background-color: #00000076;
    border-radius: 2rem;
    padding: 3rem;
  }
  input {
    background-color: transparent;
    padding: 1rem;
    border: 1px solid #9a86f3;
    border-radius: 0.7rem;
    color: white;
    width: 100%;
    font-size: 1rem;
    &:focus {
      border-color: white;
      outline: none;
    }
  }
  button {
    background-color: #9a86f3;
    color: white;
    padding: 1rem;
    border: none;
    cursor: pointer;
    border-radius: 0.4rem;
    font-size: 1rem;
    &:hover {
      background-color: #7c6ce0;
    }
  }
  span {
    color: white;
    text-align: center;
    a {
      color: #9a86f3;
      font-weight: bold;
    }
  }
`;

export default Register;
