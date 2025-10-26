import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ name, age, profession }) => (
  <div className="profile-card">
    <h2>{name}</h2>
    <p>Age: {age}</p>
    <p>Profession: {profession}</p>
  </div>
);

export default ProfileCard;
