import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AllContacts from "../Components/AllContacts";
import { allUsersRoute, host } from "../utils/apiRoutes";
import Welcome from "../Components/Welcome";
import ChatContainer from "../Components/ChatContainer";

const LOCALHOST_KEY = process.env.REACT_APP_LOCALHOST_KEY || "chat-user";

const Chat = () => {
  const navigate = useNavigate();
  const socket = useRef();
  const [currentUser, setCurrentUser] = useState(undefined);
  const [currentChat, setCurrentChat] = useState(undefined);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem(LOCALHOST_KEY);
    if (!user) {
      navigate("/login");
    } else {
      setCurrentUser(JSON.parse(user));
    }
  }, [navigate]);

  useEffect(() => {
    if (currentUser) {
      socket.current = io(host);
      socket.current.emit("add-user", currentUser._id);
    }
  }, [currentUser]);

  useEffect(() => {
    const fetchContacts = async () => {
      if (currentUser) {
        try {
          const { data } = await axios.get(`${allUsersRoute}/${currentUser._id}`);
          setContacts(data);
        } catch (err) {
          console.error("Failed to fetch contacts", err);
        }
      }
    };
    fetchContacts();
  }, [currentUser]);

  const handleChangeChat = (chat) => setCurrentChat(chat);

  return (
    <Container>
      <div className="container">
        <AllContacts
          contacts={contacts}
          currentUser={currentUser}
          changeChat={handleChangeChat}
        />
        {currentChat === undefined ? (
          <Welcome currentUser={currentUser} />
        ) : (
          <ChatContainer
            currentChat={currentChat}
            currentUser={currentUser}
            socket={socket}
          />
        )}
      </div>
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #131324;
  .container {
    height: 85vh;
    width: 85vw;
    background-color: #00000076;
    display: grid;
    grid-template-columns: 25% 75%;
    @media screen and (min-width: 720px) and (max-width: 1080px) {
      grid-template-columns: 35% 65%;
    }
  }
`;

export default Chat;
