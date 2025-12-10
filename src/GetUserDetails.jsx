import axios from "axios";
import React, { useEffect, useState } from "react";

export default function GetUserDetails() {
  let [user, setuser] = useState([]);
  // use the useeffect because it is automatic call when object is in mouting fase
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((respone) => {
        console.log(respone.data);
        setuser(respone.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });
  return (
    <div>
      <h1>User Data</h1>
      <table className="table bg-dark table-sm">
        <tr className="bg-success">
          <th>id</th>
          <th>name</th>
          <th>username</th>
          <th>email</th>
          <th>phone</th>
          <th>website</th>
        </tr>
        {user.map((u) => (
          <tr className="text-info ">
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.username}</td>
            <td>{u.email}</td>
            <td>{u.phone}</td>
            <td>{u.website}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}
