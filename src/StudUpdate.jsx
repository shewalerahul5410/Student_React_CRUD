import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function StudUpdate() {
  let navigate = useNavigate(); // that is use to go on one page to another page

  let info = useParams(); // used for a acccess the id for updatation
  let id = info.id;

  let [stud, setStud] = useState();
  let [name, setname] = useState("");
  let [email, setEmail] = useState("");
  let [contact, setContact] = useState(0);
  let [course, setCourse] = useState("");

  // useEffect it is occured when broweser page in loading site then automatic call the useEffect
  useEffect(() => {
    axios
      .get(`http://localhost:8080/getbyidstud?id=${id}`)
      .then((responce) => {
        setStud(responce.data);
        setname(responce.data.name);
        setEmail(responce.data.email);
        setContact(responce.data.contact);
        setCourse(responce.data.course);
      })
      .catch(() => {
        alert("error occurred");
      });
  }, [id]);

  // this function use to update the preveious data and add the updated data in the database;
  let updatestud = () => {
    // this is use to store the new data in the studnet database because i pass the @RequestBody in the backend for store updatation
    let newstudent = { name, email, contact, course };

    axios
      .put(`http://localhost:8080/updatestud?id=${id}`, newstudent)
      .then((responce) => {
        if (
          responce.data == "Data update successfully in the student database"
        ) {
          alert(responce.data);
          navigate(-1);
        }
      })
      .catch((error) => {
        alert("something went wrong", error);
      });
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          background: "rgba(255, 255, 255, 0.9)",
          borderRadius: "20px",
          padding: "30px 40px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          maxWidth: "1000px",
          width: "100%",
          gap: "50px",
        }}
      >
        {/* Form Section */}
        <form
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#4A0072",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            ✨ Update Student ✨
          </h2>

          <label>Enter Name:</label>
          <input
            type="text"
            onChange={(e) => {
              setname(e.target.value);
            }}
            value={name}
            className="form-control"
            style={{
              borderRadius: "12px",
              border: "2px solid #8e44ad",
              padding: "8px",
            }}
          />

          <label>Enter Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="form-control"
            style={{
              borderRadius: "12px",
              border: "2px solid #2980b9",
              padding: "8px",
            }}
          />

          <label>Enter Contact No:</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
            }}
            className="form-control"
            style={{
              borderRadius: "12px",
              border: "2px solid #e67e22",
              padding: "8px",
            }}
          />

          <label>Enter Course:</label>
          <select
            className="form-control"
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
            }}
            style={{
              borderRadius: "12px",
              border: "2px dotted #27ae60",
              padding: "10px",
            }}
          >
            <option value="">Select option</option>
            <option value="java">Java</option>
            <option value="php">PHP</option>
            <option value="python">Python</option>
            <option value="c++">C++</option>
          </select>

          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="submit"
              value="Click For Update"
              onClick={updatestud}
              style={{
                flex: 1,
                background: "linear-gradient(90deg, #9e3d36ff, #dd2476)",
                color: "black",
                border: "none",
                borderRadius: "12px",
                padding: "15px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.opacity = "1")}
              onMouseOut={(e) => (e.target.style.opacity = "1")}
            />
          </div>

          <button
            type="button"
            onClick={() => navigate("/viewstudents")} // use to go to on this page using onclick
            style={{
              marginTop: "20px",
              background: "#2575fc",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "12px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s",
              width: "100%",
            }}
            onMouseOver={(e) => (e.target.style.opacity = "0.85")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            GoBack
          </button>
        </form>

        {/* Optional info or image section on right */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="student"
            style={{ width: "80%", borderRadius: "15px" }}
          />
        </div>
      </div>
    </div>
  );
}
