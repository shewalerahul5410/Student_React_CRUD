import React from "react";
import { useState } from "react";
export default function Formhandling() {
  let [firstname, setFirstname] = useState("");
  let [lastname, setLlastname] = useState("");
  let [email, setEmail] = useState("");
  let [city, setCity] = useState("");
  let update = (event) => {
    //event store current html control on which event get applied
    setFirstname(event.target.value);
  };

  let register = (event) => {
    //event store <form> element currently
    event.preventDefault();
    //it refreshing the web page
    alert("welcome  " + firstname + " " + lastname + " to hefshine!!!!!!!");
    document.write("<br>your email is " + email);
    document.write("selected city is " + city);
  };
  return (
    <div>
      <form onSubmit={register}>
        <h1 style={{ color: "red" }}>Registration form </h1>
        Enter first name:<input type="text" onChange={update}></input> <br></br>
        Enter last name:
        <input
          type="text"
          onChange={(event) => {
            setLlastname(event.target.value);
          }}
        ></input>{" "}
        <br></br>
        Enter email:
        <input
          type="text"
          onChange={(demo) => {
            setEmail(demo.target.value);
          }}
        ></input>{" "}
        <br></br>
        select value:{" "}
        <select
          onChange={(event) => {
            setCity(event.target.value);
          }}
        >
          <option>select option</option>
          <option value="pune">Pune</option>
          <option value="satara">satara</option>
          <option value="karmala">karmala</option>
        </select>{" "}
        <br></br>
        <input type="submit" value="register"></input>
      </form>
    </div>
  );
}
