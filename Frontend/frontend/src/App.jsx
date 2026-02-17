import React, { useEffect, useState } from "react";
import axios from "axios";
const App = () => {
  const [jokes, setJokes] = useState([]);
  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((response) => {
        setJokes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  return (
    <div className="main">
      <h1>Hello This is to show you jokes</h1>
      <p>jokes: {jokes.length}</p>

      {jokes.map((elem, idx) => { 
        return(
        <div key={idx}>
          <h3>{elem.title}</h3>;<p>{elem.content}</p>
        </div>
        );
      })}
    </div>
  );
};

export default App;
