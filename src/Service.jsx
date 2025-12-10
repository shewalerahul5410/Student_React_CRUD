import React from "react";
import { useNavigate } from "react-router-dom";

export default function Service() {
  let navigate = useNavigate();

  return (
    <div>
      <h1 className="text-center text-info">This is a Service Page</h1>
      <button
        className="btn btn-primary"
        onClick={() => {
          navigate("/home");
        }}
      >
        Go to home page
      </button>
    </div>
  );
}
