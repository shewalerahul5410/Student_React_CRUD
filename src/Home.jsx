import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  //navigate return a data and store variable and then used with the page path
  let navigate = useNavigate();

  return (
    <div>
      <h1 className="text-center fw-bold text-primary">This is a Home Page</h1>
      <button
        className="btn btn-danger d-inline-block"
        onClick={() => {
          navigate("/aboutUs");
        }}
      >
        go to aboutUS page
      </button>
    </div>
  );
}
