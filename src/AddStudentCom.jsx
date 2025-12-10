import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddStudentCom() {
  let [name, setname] = useState("");
  let [email, setEmail] = useState("");
  let [contact, setMobNo] = useState("");
  let [course, setCourses] = useState("");

  let navigate = useNavigate();

  let validation = () => {
    if (name === "" || email === "" || contact === "" || course === "") {
      alert("Fill all fields");
      return false;
    } else if (!/^[A-Za-z\s]{2,20}$/.test(name)) {
      alert("Name must be alphabetic and 2–20 chars");
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Invalid email");
      return false;
    } else if (!/^\d{10}$/.test(contact)) {
      alert("Contact must be 10 digits");
      return false;
    }
    return true;
  };

  let addstud = (e) => {
    e.preventDefault();

    if (validation()) {
      let student = { name, email, contact, course };

      axios
        .post("http://localhost:8080/addstud", student)
        .then((response) => {
          alert(response.data);
        })
        .catch((error) => {
          alert("Something went wrong");
        });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 40%, #fad0c4 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        position: "relative", // Added for home button
      }}
    >
      {/* HOME BUTTON (Top-Left Corner) */}
      <button
        onClick={() => navigate("/home")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          backgroundColor: "#2575fc",
          color: "white",
          padding: "10px 22px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "600",
          boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
        }}
      >
        Home
      </button>

      <div
        style={{
          width: "430px",
          background: "rgba(255, 255, 255, 0.35)",
          backdropFilter: "blur(10px)",
          borderRadius: "25px",
          padding: "30px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
          border: "2px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <h1
          className="text-center mb-4"
          style={{
            fontWeight: "bold",
            color: "#4B0082",
            textShadow: "1px 1px 5px rgba(0,0,0,0.3)",
          }}
        >
          ✨ Add Student ✨
        </h1>

        <form onSubmit={addstud}>
          <label className="fw-bold">Enter Name:</label>
          <input
            type="text"
            onChange={(e) => setname(e.target.value)}
            className="form-control mb-3"
            style={{
              borderRadius: "12px",
              border: "2px solid #8e44ad",
            }}
          />

          <label className="fw-bold">Enter Email:</label>
          <input
            type="text"
            onChange={(e) => setEmail(e.target.value)}
            className="form-control mb-3"
            style={{
              borderRadius: "12px",
              border: "2px solid #2980b9",
            }}
          />

          <label className="fw-bold">Enter Contact No:</label>
          <input
            type="text"
            onChange={(e) => setMobNo(e.target.value)}
            className="form-control mb-3"
            style={{
              borderRadius: "12px",
              border: "2px solid #e67e22",
            }}
          />

          <label className="fw-bold">Select Course:</label>
          <select
            onChange={(e) => setCourses(e.target.value)}
            className="form-control mb-3"
            style={{
              borderRadius: "12px",
              border: "2px solid #27ae60",
            }}
          >
            <option value="">Select option</option>
            <option value="java">Java</option>
            <option value="php">PHP</option>
            <option value="python">Python</option>
            <option value="c++">C++</option>
          </select>

          <button
            type="submit"
            className="btn w-100 mb-3"
            style={{
              background:
                "linear-gradient(90deg, #ff6f91, #ff9671, #ffc75f, #f9f871)",
              border: "none",
              color: "black",
              fontWeight: "bold",
              padding: "12px",
              borderRadius: "14px",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.opacity = "0.85")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            ➕ Add Student
          </button>
        </form>

        <button
          className="btn w-100"
          onClick={() => navigate("/viewstudents")}
          style={{
            background: "linear-gradient(90deg, #00c6ff, #0072ff)",
            border: "none",
            color: "white",
            fontWeight: "bold",
            padding: "12px",
            borderRadius: "14px",
            transition: "0.3s",
            marginTop: "10px",
          }}
          onMouseOver={(e) =>
            (e.target.style.boxShadow = "0 0 15px rgba(0, 114, 255, 0.7)")
          }
          onMouseOut={(e) => (e.target.style.boxShadow = "none")}
        >
          📄 View Students
        </button>
      </div>
    </div>
  );
}
