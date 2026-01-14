import React, { useState } from "react";
import axios from "axios";

function AddHome() {
  const [homeName, setHomeName] = useState("");
  const [address, setAddress] = useState("");
  const [rooms, setRooms] = useState("");

  const submitHandler = async () => {
    await axios.post("http://localhost:5000/api/home/add", {
      homeName,
      address,
      rooms
    });
    alert("Home Added");
  };

  return (
    <div>
      <input placeholder="Home Name" onChange={e => setHomeName(e.target.value)} />
      <input placeholder="Address" onChange={e => setAddress(e.target.value)} />
      <input placeholder="Rooms" onChange={e => setRooms(e.target.value)} />
      <button onClick={submitHandler}>Add Home</button>
    </div>
  );
}

export default AddHome;
