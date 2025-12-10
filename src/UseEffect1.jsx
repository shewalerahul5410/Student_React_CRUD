import React, { useEffect } from "react";

export default function UseEffect1() {
  useEffect(() => {});
  {
    console.log("this is a useEfect call");
  }

  return (
    <div>
      <h1>Hello this is a useEffect functional componant</h1>
    </div>
  );
}
