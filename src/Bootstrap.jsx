import React from "react";

export default function Bootstrap() {
  // this is a example of bootstrap libraries
  // you create table for format data then bootstrp direct apply the css using built in librares name
  return (
    <div>
      <h1></h1>
      <table className="table table-bordered bg-info">
        <tr className="bg-success text-light">
          <th>ROllNO</th>
          <th>Name</th>
          <th>location</th>
          <th>Roll</th>
        </tr>
        <tr className="text-success">
          <td>1</td>
          <td>Rahul</td>
          <td>Pune</td>
          <td>Developer</td>
        </tr>
      </table>
      <img
        src="https://cloudinary-marketing-res.cloudinary.com/image/upload/w_1300/q_auto/f_auto/hiking_dog_mountain"
        className="img-fluid rounded w-100 rounded-circle img-thumbnail rounded-pill float-start mx-auto d-block d-inline-block shadow border opacity-100 hover-opacity-25"
      ></img>
    </div>
  );
}
