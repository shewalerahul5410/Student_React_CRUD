import axios from "axios";
import React, { useEffect, useState } from "react";

export default function GetStudent() {
  let [stud, setStud] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/getstud")
      .then((solve) => {
        console.log(solve.data);
        setStud(solve.data);
      })
      .catch((error) => {
        alert("please check the all code, occures the some mistake");
      });
  }, []);
  return (
    <div>
      <h1>Student Data</h1>
      <table className="table bg-info">
        <tr className="bg-success">
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Contact</th>
          <th>Course</th>
          <th>Action</th>
        </tr>
        {stud.map((e) => (
          <tr className="text-secondary">
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td>{e.email}</td>
            <td>{e.contact}</td>
            <td>{e.course}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}
