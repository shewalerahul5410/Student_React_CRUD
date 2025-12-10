import React, { useState } from "react";

export default function FormCreate() {
  // usestate is a hook in react
  // that is used to declare the variable in functional companant
  let [firstnamee, setFirstnamee] = useState("");
  let [lastname, setLastname] = useState("");
  let [mobNo, setMobNo] = useState();
  let [city, setCity] = useState("");
  let [gender, setGender] = useState("");
  let [courses, setCourses] = useState([]);

  let register = (event) => {
    // register is a main form data store and then retrivel and show on the browser
    event.preventDefault(); // this is used for a not again refresh the page when onclick the resister button
    alert("hello.... " + firstnamee + " " + lastname + " welcome to kolhapur.");
    document.write("my mobail number is: " + mobNo);
    document.write("<br>my village is : " + city);
    document.write("<br>my gender is : " + gender);
    document.write("<br>my courses is : " + courses);
  };

  let updategender = (e) => {
    setGender(e.target.value);
  };

  let uodatecouse = (e) => {
    let value = e.target.value;
    let check = e.target.checked;
    if (check == true) {
      setCourses([...courses, value]);
    } else {
      setCourses(courses.filter((d) => d != value));
    }

    // spread array it is used for every time go on data and retrive and data new
  };
  // this is a code of html using the javascript. downwala

  return (
    <div style={{ textAlign: "center" }}>
      {/* onsumbit used to because your form done then click on register button and then save data on server   */}
      <form onSubmit={register} style={{ margin: "12px" }}>
        <h1 style={{ color: "green", textAlign: "center" }}>
          Registartion form
        </h1>
        Enter firstName :{" "}
        <input
          type="text"
          placeholder="Enter FirstName"
          onChange={(e) => {
            setFirstnamee(e.target.value);
          }}
          style={{ backgroundColor: "yellow" }}
        ></input>
        <br></br>
        Enter LastName :
        <input
          style={{ backgroundColor: "yellow" }}
          type="text"
          placeholder="Enter LastName"
          onChange={(e) => {
            setLastname(e.target.value); // this is used for retrive the data from the form input and save into name
          }}
        ></input>
        <br></br>
        Enter mobNo - :
        <input
          style={{ backgroundColor: "yellow" }}
          type="number"
          placeholder="Mobail Number"
          onChange={(e) => {
            setMobNo(e.target.value);
          }}
        ></input>
        <br></br>
        Select city:
        <select
          onChange={(e) => {
            setCity(e.target.value);
          }}
        >
          <option>Select Option</option>
          <option value="pune">Pune</option>
          <option value="kolhapur">Kolhapur</option>
          <option value="satara">Satara</option>
          <option value="Sangali">Sangali</option>
        </select>
        <br></br>
        Select Gender:
        <input
          type="radio"
          value="female"
          name="gender"
          onChange={updategender} // this is a function
        ></input>
        Female
        <input
          type="radio"
          value="male"
          name="gender"
          onChange={updategender}
        ></input>
        Male
        <input
          type="radio"
          value="other"
          name="gender" // same name used for a at the one time select the one option.
          onChange={updategender}
        ></input>
        Other
        <br></br>
        <br></br>
        <br></br>
        Selct course :<br></br>{" "}
        <input type="checkbox" value="c" onChange={uodatecouse}></input>C
        Programming
        <br></br>
        <input type="checkbox" value="java" onChange={uodatecouse}></input>Java
        Programming<br></br>
        <input type="checkbox" value="php" onChange={uodatecouse}></input>Php
        Programming<br></br>
        <input type="checkbox" value="python" onChange={uodatecouse}></input>
        Python Programming<br></br>
        <br></br>
        <input type="submit" value="Register" style={{ color: "red" }}></input>
      </form>
      <h1>Selected course is : {courses.join(",  ")}</h1>
    </div>
  );
}
