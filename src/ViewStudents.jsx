import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ViewStudents() {
  let [stud, setStud] = useState([]);

  let navigate = useNavigate(); //Hooks

  useEffect(() => {
    axios
      .get("http://localhost:8080/getstud")
      .then((res) => {
        setStud(res.data);
      })
      .catch(() => {
        alert("Error fetching students");
      });
  }, []);

  let deletestud = (id) => {
    axios
      .delete(`http://localhost:8080/deletestud?id=${id}`)
      .then((response) => {
        if (response.data === "data delete successfully from the database") {
          alert("Deleted successfully!");
          setStud(stud.filter((x) => x.id !== id)); // Auto-refresh after delete
        } else {
          alert("No data found for deletion");
        }
      })
      .catch(() => {
        alert("Something went wrong...");
      });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
        padding: "30px",
        display: "flex",
        justifyContent: "center",
        position: "relative", // needed for home button
      }}
    >
      {/* ⭐ HOME BUTTON (Top-left corner) */}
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
          width: "90%",
          maxWidth: "900px",
          background: "rgba(255,255,255,0.30)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "25px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          border: "2px solid rgba(255,255,255,0.4)",
        }}
      >
        <h2
          className="text-center mb-4"
          style={{
            fontWeight: "bold",
            color: "#4A0072",
            textShadow: "1px 1px 4px rgba(0,0,0,0.4)",
          }}
        >
          📄 All Students
        </h2>

        <table
          className="table table-bordered table-hover"
          style={{
            background: "rgba(255,255,255,0.6)",
            borderRadius: "15px",
            overflow: "hidden",
          }}
        >
          <thead
            style={{
              background: "linear-gradient(90deg, #7F00FF, #E100FF)",
              color: "white",
              fontSize: "18px",
            }}
          >
            <tr className="table table-striped table-hover table-bordered align-middle text-center">
              <th className="text-info">ID</th>
              <th className="text-info">Name</th>
              <th className="text-info">Email</th>
              <th className="text-info">Contact</th>
              <th className="text-info">Course</th>
              <th className="text-info">Action</th>
            </tr>
          </thead>

          <tbody>
            {stud.map((s) => (
              <tr
                key={s.id}
                style={{
                  fontWeight: "500",
                  background: "rgba(255,255,255,0.8)",
                }}
              >
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.contact}</td>
                <td>{s.course}</td>

                <td>
                  <button
                    className="btn"
                    style={{
                      background: "linear-gradient(90deg, #ff512f, #dd2476)",
                      color: "white",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "10px",
                      boxShadow: "0 4px 10px rgba(221,36,118,0.5)",
                      fontWeight: "bold",
                      transition: "0.3s",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.transform = "scale(1.08)")
                    }
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                    onClick={() => deletestud(s.id)}
                  >
                    ❌ Delete
                  </button>
                  <button
                    className="btn"
                    style={{
                      background:
                        "linear-gradient(90deg, #9e8d8aff, #9a9195ff)",
                      color: "white",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "10px",
                      boxShadow: "0 4px 10px rgba(188, 120, 18, 0.5)",
                      fontWeight: "bold",
                      transition: "0.3s",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.transform = "scale(1.08)")
                    }
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                    onClick={(e) => {
                      navigate(`/update_stud/${s.id}`);
                    }}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
