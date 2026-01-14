import React, { useEffect, useState } from "react";
import axios from "axios";

function HomeList() {
  const [homes, setHomes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/home")
      .then(res => setHomes(res.data));
  }, []);

  return (
    <ul>
      {homes.map((home, index) => (
        <li key={index}>
          {home.homeName} - {home.address} - Rooms: {home.rooms}
        </li>
      ))}
    </ul>
  );
}

export default HomeList;
