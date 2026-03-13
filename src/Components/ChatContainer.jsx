import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import styled from "styled-components";
import Input from "./Input";
import Logout from "./Logout";
import {
  getMessageRoute,
  sendMessageRoute,
} from "../utils/apiRoutes";

const ChatContainer = ({ currentChat, currentUser, socket }) => {
  const scrollRef = useRef();
  const [messages, setMessages] = useState([]);
  const [arrivalMessage, setArrivalMessage] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      if (currentChat && currentUser) {
        try {
          const { data } = await axios.post(getMessageRoute, {
            from: currentUser._id,
            to: currentChat._id,
          });
          setMessages(data);
        } catch (err) {
          console.error("Failed to fetch messages", err);
        }
      }
    };
    fetchMessages();
  }, [currentChat, currentUser]);

  useEffect(() => {
    if (socket?.current) {
      socket.current.on("msg-receive", (msg) => {
        setArrivalMessage({ fromSelf: false, message: msg });
      });
    }
  }, [socket]);

  useEffect(() => {
    if (arrivalMessage && currentChat) {
      setMessages((prev) => [...prev, arrivalMessage]);
    }
  }, [arrivalMessage, currentChat]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMsg = async (msg) => {
    if (!currentUser || !currentChat) return;

    const messageData = {
      from: currentUser._id,
      to: currentChat._id,
      message: msg,
    };

    socket?.current?.emit("send-msg", {
      to: currentChat._id,
      from: currentUser._id,
      msg,
    });

    try {
      await axios.post(sendMessageRoute, messageData);
      setMessages((prev) => [...prev, { fromSelf: true, message: msg }]);
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  return (
    <Container>
      <div className="chat-header">
        <div className="user-details">
          <div className="username">
            <h3>{currentChat?.username}</h3>
          </div>
        </div>
        <Logout />
      </div>
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div ref={scrollRef} key={index}>
            <div
              className={`message ${
                message.fromSelf ? "sended" : "received"
              }`}
            >
              <div className="content">
                <p>{message.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Input handleSendMsg={handleSendMsg} />
    </Container>
  );
};

const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 80% 10%;
  gap: 0.1rem;
  overflow: hidden;
  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 2rem;
    background-color: #080420;
    .user-details .username h3 {
      color: white;
      margin: 0;
    }
  }
  .chat-messages {
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow: auto;
    background-color: #131324;
    &::-webkit-scrollbar {
      width: 0.2rem;
    }
    &::-webkit-scrollbar-thumb {
      background-color: #ffffff39;
      border-radius: 1rem;
    }
    .message {
      display: flex;
      align-items: center;
      .content {
        max-width: 40%;
        overflow-wrap: break-word;
        padding: 1rem;
        font-size: 1.1rem;
        border-radius: 1rem;
        color: #d1d1d1;
      }
    }
    .sended {
      justify-content: flex-end;
      .content {
        background-color: #4f04ff21;
      }
    }
    .received {
      justify-content: flex-start;
      .content {
        background-color: #9900ff20;
      }
    }
  }
`;

export default ChatContainer;
