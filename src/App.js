
import React, { useState } from "react";


function App() {

  const name = "Alex";
  const age = 20;
  const isStudent = true;


  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  const [message, setMessage] = useState("Click the button to see my enthusiasm!");
  const [headingColor, setHeadingColor] = useState("black");

  // Function to show enthusiasm
  const showEnthusiasm = () => {
    setMessage("Hello from React! I love my hobbies!");
    setHeadingColor("lightblue");

    // Using document.getElementById as requested
    document.getElementById("enthusiasmMessage").innerText =
      "Hello from React! I love my hobbies!";
  };

  // Generate list using for loop
  let hobbiesListForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesListForLoop.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-lg" style={{ width: "28rem" }}>
        {/* Heading */}
        <h1 style={{ color: headingColor }} className="text-center mb-3">
          My Profile
        </h1>

        {/* Personal Info Card */}
        <div className="card-body text-center">
          <h4 className="card-title">{name}</h4>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>

        {/* Hobbies Lists */}
        <div className="mt-3">
          <h5>Hobbies (For Loop):</h5>
          <ul>{hobbiesListForLoop}</ul>

          <h5>Hobbies (map()):</h5>
          <ul>
            {favoriteHobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>

        {/* Enthusiasm Button */}
        <button className="btn btn-primary mt-3" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>

        {/* Enthusiasm Message */}
        <p id="enthusiasmMessage" className="mt-3 text-muted">
          {message}
        </p>
      </div>
    </div>
  );
}

export default App;