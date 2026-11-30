
import React from "react";
import { useState, useEffect } from "react";

function Mode() {
  const [modeOn, setModeOn] = useState(true);

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");

    if (savedMode !== null) {
      setModeOn(savedMode === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("mode", modeOn);
  }, [modeOn]);
// function changeMode() {
//     if (modeOn = true) {
//       return "Light Mode"
//     }else {
//       return "Dark Mode"
//     }
// }
  return (
    <div
      style={{
        backgroundColor: modeOn ? "white" : "black",
        color: modeOn ? "black" : "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <h2>Light-Dark Mode</h2>

      <h1>{modeOn ? "Light Mode" : "Dark Mode"}</h1>
      /* {<button onclick= {changeMode}>{!modeOn}</button>} */

      <button onClick={() => setModeOn(!modeOn)}>
        {modeOn ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}

export default Mode;
