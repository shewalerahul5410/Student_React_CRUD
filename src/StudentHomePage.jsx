import React from "react";
import { useNavigate } from "react-router-dom";

export default function StudentHomePage() {
  let navigate = useNavigate();

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Poppins, sans-serif",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          fontWeight: "700",
          marginBottom: "20px",
          color: "yellow",
        }}
      >
        Student Management System
      </h1>

      {/* Navigation Bar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          padding: "15px 20px",
          borderRadius: "12px",
          backdropFilter: "blur(5px)",
        }}
      >
        <button className="nav-btn" onClick={() => navigate("/home")}>
          Home
        </button>

        <button className="nav-btn" onClick={() => navigate("/about")}>
          About
        </button>

        <button className="nav-btn" onClick={() => navigate("/students")}>
          Add Student
        </button>

        <button className="nav-btn" onClick={() => navigate("/viewstudents")}>
          View Students
        </button>
      </nav>

      {/* Info Section */}
      <div
        style={{
          marginTop: "40px",
          background: "rgba(255, 255, 255, 0.2)",
          padding: "30px",
          borderRadius: "15px",
          backdropFilter: "blur(6px)",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          flexGrow: 1,
        }}
      >
        <h2 style={{ fontWeight: "700", marginBottom: "10px" }}>
          Welcome to the Student Portal 🎓
        </h2>
        <p style={{ fontSize: "18px", lineHeight: "1.6", opacity: "0.9" }}>
          Manage all student details easily with our modern and user-friendly
          dashboard. You can add new students, view records, update information,
          and delete data — all in one place.
        </p>
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(5px)",
          borderRadius: "12px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.9,
        }}
      >
        <p>© 2025 Student Management System. All rights reserved.</p>
        <p>
          Follow us on:
          <span style={{ marginLeft: "8px" }}>
            <a
              href="#"
              style={{
                color: "#fff",
                margin: "0 5px",
                textDecoration: "underline",
              }}
            >
              Facebook
            </a>
            <a
              href="#"
              style={{
                color: "#fff",
                margin: "0 5px",
                textDecoration: "underline",
              }}
            >
              Twitter
            </a>
            <a
              href="#"
              style={{
                color: "#fff",
                margin: "0 5px",
                textDecoration: "underline",
              }}
            >
              Instagram
            </a>
          </span>
        </p>
      </footer>

      {/* Button Styling */}
      <style>
        {`
          .nav-btn {
            padding: 10px 18px;
            border: none;
            border-radius: 8px;
            background: white;
            color: #2575fc;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.3s ease;
          }

          .nav-btn:hover {
            background: #2575fc;
            color: white;
            transform: scale(1.05);
          }

          a:hover {
            color: #6a11cb;
          }
        `}
      </style>
    </div>
  );
}
