import React, { useEffect, useState } from "react";

export default function UnmoutingEffect() {
  let [counter, setcount] = useState(0);

  useEffect(() => {
    console.log("hello mounting");
    document.addEventListener("click", handlemouse);
    return () => {
      document.removeEventListener("click", handlemouse);
      console.log("click event remove successfully");
    };
  }, []);

  let handlemouse = () => {
    document.getElementById("para").style.color = "green";
  };
  return (
    <div>
      <h1 id="para">this is a unmouting fase functional componant</h1>
    </div>
  );
}
