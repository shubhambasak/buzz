import React from "react";
import styled from "styled-components";
import HelloBee from "./HelloBee.png";

const Welcome = ({ currentUser }) => {
  const userName = currentUser?.username || "";

  return (
    <Container>
      <img src={HelloBee} alt="Hello" />
      <h1>
        Hello <span>{userName}</span>!
      </h1>
      <p>Select a contact to start chatting</p>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  color: white;
  img {
    height: 15rem;
  }
  h1 {
    margin: 1rem 0;
  }
  span {
    color: #9a86f3;
  }
  p {
    color: #b8b8d4;
  }
`;

export default Welcome;
