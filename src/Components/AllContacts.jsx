import React, { useState } from "react";
import styled from "styled-components";
import Logo from "../Pages/Logo.jpeg";

const AllContacts = ({ contacts, currentUser, changeChat }) => {
  const [currentSelected, setCurrentSelected] = useState(undefined);

  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  };

  if (!currentUser) return null;

  return (
    <Container>
      <div className="heading">
        <img src={Logo} alt="logo" />
        <h3>Buzz Chat</h3>
      </div>
      <div className="contacts">
        {contacts.map((contact, index) => (
          <div
            className={`contact ${index === currentSelected ? "selected" : ""}`}
            key={contact._id}
            onClick={() => changeCurrentChat(index, contact)}
          >
            <div className="username">
              <h3>{contact.username}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="current-user">
        <div className="username">
          <h3>{currentUser.username}</h3>
        </div>
      </div>
    </Container>
  );
};

const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 75% 15%;
  overflow: hidden;
  background-color: #080420;
  .heading {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    padding: 1rem;
    img {
      height: 2rem;
    }
    h3 {
      color: white;
      text-transform: uppercase;
    }
  }
  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: auto;
    gap: 0.8rem;
    padding: 0.5rem;
    &::-webkit-scrollbar {
      width: 0.2rem;
    }
    &::-webkit-scrollbar-thumb {
      background-color: #ffffff39;
      border-radius: 1rem;
    }
    .contact {
      background-color: #ffffff34;
      min-height: 5rem;
      cursor: pointer;
      width: 90%;
      border-radius: 0.5rem;
      padding: 0.5rem 1rem;
      display: flex;
      align-items: center;
      transition: 0.3s ease;
      .username h3 {
        color: white;
        margin: 0;
      }
    }
    .contact:hover {
      background-color: #ffffff4d;
    }
    .selected {
      background-color: #9a86f3;
    }
  }
  .current-user {
    background-color: #0d0d30;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.5rem;
    .username h3 {
      color: white;
      margin: 0;
    }
  }
`;

export default AllContacts;
