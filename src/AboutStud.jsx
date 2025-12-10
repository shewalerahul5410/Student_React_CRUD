import React from "react";
import { useNavigate } from "react-router-dom";

export default function AboutStud() {
  let navigate = useNavigate();
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        fontFamily: "Poppins, sans-serif",
        position: "relative", // added for button positioning
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* HOME BUTTON — moved to left corner */}
      <button
        onClick={() => navigate("/home")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          backgroundColor: "#2575fc",
          color: "white",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        Home
      </button>

      {/* CONTENT BOX */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.8)",
          padding: "40px",
          borderRadius: "20px",
          maxWidth: "700px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          backdropFilter: "blur(10px)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#6a11cb",
            fontWeight: "700",
            marginBottom: "20px",
          }}
        >
          About Student Management System
        </h1>

        <p
          style={{
            color: "#333",
            fontSize: "18px",
            lineHeight: "1.6",
            marginBottom: "20px",
          }}
        >
          Our Student Management System helps you efficiently manage and
          maintain student records. From adding new students to viewing and
          updating existing details, everything is designed with simplicity and
          accuracy.
        </p>

        <p
          style={{
            color: "#444",
            fontSize: "17px",
            lineHeight: "1.6",
            marginBottom: "25px",
          }}
        >
          The system is built using modern technologies like React, Axios, and
          Java Spring Boot backend to ensure smooth performance and a
          user-friendly experience.
        </p>

        <h3 style={{ color: "#2575fc", marginBottom: "15px" }}>
          ✨ Key Features
        </h3>

        <ul style={{ textAlign: "left", color: "#333", fontSize: "16px" }}>
          <li>✔ Add new student details</li>
          <li>✔ View all student records</li>
          <li>✔ Delete student data</li>
          <li>✔ User-friendly and modern UI</li>
          <li>✔ Fast and secure backend</li>
        </ul>
      </div>
    </div>
  );
}
