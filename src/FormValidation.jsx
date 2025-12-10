import React, { useState } from "react";

export default function FormValidation() {
  let [firstName, setFirstnamee] = useState("");
  let [lastname, setLastname] = useState("");
  let [Email, setEmail] = useState("");
  let [contact, setcontact] = useState(0);
  let [password, setpassword] = useState("");
  let [conpassword, setconpassword] = useState("");
  let [gender, setGender] = useState("");

  let validation = () => {
    if (!/\S+@\S+\.\S+/.test(Email)) {
      alert("Invalid email format");
      return false;
    }

    if (!/^\d{10}$/.test(contact)) {
      alert("please enter the 10 number digit for contact");
      return false;
    }

    if (password.length < 8 || password.length > 13) {
      alert("must be declare the 8 numbers and 13 numbers password|");
      return false;
    }
    if (password !== conpassword) {
      alert("your password is not match , please try again........");
      return false;
    }

    if (
      firstName === "" ||
      lastname === "" ||
      Email === "" ||
      contact === 0 ||
      password === "" ||
      conpassword === "" ||
      gender === ""
    ) {
      alert("fillup the all fields then click on submit");
      return false;
    } else if (!/^[A-Za-z\s]{2,20}$/.test(firstName)) {
      alert(
        "please enter the alphabets in first name fiels.... and min 2o rmax 20 characters"
      );
      return false;
    } else if (!/^[A-Za-z\s]{2,30}$/.test(lastname)) {
      alert(
        "please enter the alphabets in last name fiels.... and min 2o rmax 20 characters"
      );
      return false;
    } else {
      return true;
    }
  };
  let register = (e) => {
    e.preventDefault();
    if (validation()) {
      alert("your registation has been successfully: " + firstName);
    }
  };
  // this is a part of DOM manipulation means html + javascript code
  return (
    <div className="maindiv">
      <form onSubmit={register} className="mainform">
        <br></br> <br></br>
        Enter firstName:{" "}
        <input
          className="input"
          type="text"
          onChange={(e) => {
            setFirstnamee(e.target.value);
          }}
        ></input>
        <br></br>
        Enter lastname :{" "}
        <input
          className="input"
          type="text"
          onChange={(e) => {
            setLastname(e.target.value);
          }}
        ></input>
        <br></br>
        Enter Email ---- :{" "}
        <input
          className="input"
          type="text"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        ></input>
        <br></br>
        Enter contactno :{" "}
        <input
          className="input"
          type="number"
          onChange={(e) => {
            setcontact(e.target.value);
          }}
        ></input>
        <br></br>
        Enter password :{" "}
        <input
          className="input"
          type="password"
          onChange={(e) => {
            setpassword(e.target.value);
          }}
        ></input>
        <br></br>
        Enter confPass :{" "}
        <input
          className="input"
          type="password"
          onChange={(e) => {
            setconpassword(e.target.value);
          }}
        ></input>
        <br></br>
        Select Gender :{" "}
        <input
          className="input"
          type="radio"
          name="gender"
          value="male"
          onChange={(e) => {
            setGender(e.target.value);
          }}
        ></input>
        Male
        <input
          className="input"
          type="radio"
          name="gender"
          value="female"
          onChange={(e) => {
            setGender(e.target.value);
          }}
        ></input>
        FeMale <br></br>
        <input className="input" type="submit" value="Register"></input>
      </form>
    </div>
  );
}
