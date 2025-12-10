import React from "react";
import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  // navigate used for a go to one page to another page without reloading.
  // it use with the browserRouter componant
  // install the router-dom then you apply this concept
  // that is a hook and return a value and work with the attributes
  let navigate = useNavigate();

  return (
    <div className="d-inline justify-content-center gap-3">
      <h1 className="text-center text-danger mt-3">This is a AboutUs Page</h1>
      <button
        className="btn btn-primary d-inline-block me-3"
        onClick={() => {
          navigate("/home"); // declare the path in the app.js with the route componant
        }}
      >
        go to home page
      </button>
      <br></br>

      <button
        // this is a bootstrap built in library use to styling apply on the all attributes
        className="btn btn-primary d-inline-block me-3 btn-inline"
        onClick={() => {
          navigate("/service");
        }}
      >
        go to service page
      </button>
      <br></br>
      <button
        className="btn btn-danger d-inline-block"
        onClick={() => {
          navigate(-1); // -1 used for go to the back page
        }}
      >
        BackGo
      </button>
    </div>
  );
}
