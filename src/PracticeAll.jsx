// import React, { useState } from "react";

// export default function PracticeAll() {
//   let [name, setname] = useState(""); //empty declare because i want to retrive a data from
//   let [lastname, setLastname] = useState(""); // user-input and set to setname
//   let [mobno, setMobNo] = useState(0);
//   let [email, setEmail] = useState("");

//   // this validation function is used to declare the condition on the any variable name
//   let validatation = () => {
//     if (!/\S+@\S+\.\S+/.test(email)) {
//       alert("invalid format of email......!");
//       return false;
//     }
//     if (!/^\d{10}$/.test(contact)) {
//       alert("exaclty enter the 10 numbere");
//       return false;
//     }
//     if (name === "" || lastname === "" || mobno === 0 || email === "") {
//       alert("all required the variables so please fill up the all form");
//       return false;
//     } else {
//       return true;
//     }
//   };
//   let regitser = (e) => {
//     e.preventDefault();
//     if (validatation()) {
//       alert("helllo . " + name + " " + lastname + " welcome to dubai.....!");
//     }
//   };
//   return (
//     <div>
//       <h1>There is a form handling data</h1>
//       <form onSubmit={regitser}>
//         Enter name:
//         <input
//           type="text"
//           onChange={(e) => {
//             setname(e.target.value);
//           }}
//         ></input>
//         <br></br>
//         Enter lastname:{" "}
//         <input
//           type="text"
//           onChange={(e) => {
//             setLastname(e.target.value);
//           }}
//         ></input>
//         <br></br>
//         Enter mobno:{" "}
//         <input
//           type="number"
//           onChange={(e) => {
//             setMobNo(e.target.value);
//           }}
//         ></input>
//         <br></br>
//         Enter Email:{" "}
//         <input
//           type="text"
//           onChange={(e) => {
//             setEmail(e.target.value);
//           }}
//         ></input>
//         <br></br>
//         <input type="submit" value="Register"></input>
//       </form>
//     </div>
//   );
// }
