import React from "react";
import { useNavigate } from "react-router-dom";
import { BiPowerOff } from "react-icons/bi";
import styled from "styled-components";
import axios from "axios";
import { logOutRoute } from "../utils/apiRoutes";

const LOCALHOST_KEY = process.env.REACT_APP_LOCALHOST_KEY || "chat-user";

const Logout = () => {
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      const user = JSON.parse(localStorage.getItem(LOCALHOST_KEY));
      if (user?._id) {
        await axios.get(`${logOutRoute}/${user._id}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem(LOCALHOST_KEY);
      navigate("/login");
    }
  };

  return (
    <Button onClick={handleClick}>
      <BiPowerOff />
    </Button>
  );
};

const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background-color: #9a86f3;
  border: none;
  cursor: pointer;
  svg {
    font-size: 1.3rem;
    color: white;
  }
  &:hover {
    background-color: #7c6ce0;
  }
`;

export default Logout;
