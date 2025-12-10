import logo from "./logo.svg";
import "./App.css";
import UseEffect1 from "./UseEffect1";
import UnmoutingEffect from "./UnmoutingEffect";
import { useState } from "react";
import FormHanding from "./FormHanding";
import UpdateUseEffect from "./UpdateUseEffect";
import FormCreate from "./FormCreate";
import FormValidation from "./FormValidation";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import AboutUs from "./AboutUs";
import Service from "./Service";
import NavBar from "./NavBar";
import User from "./User";
import InlineCss from "./InlineCss";
import Bootstrap from "./Bootstrap";
import PracticeAll from "./PracticeAll";
import GetUserDetails from "./GetUserDetails";
import GetStudent from "./GetStudent";
import AddStudentCom from "./AddStudentCom";
import StudUpdate from "./StudUpdate";
import Register from "./Componantdatta/Register";
import Login from "./Componantdatta/Login";
import ViewStudents from "./ViewStudents";
import StudentHomePage from "./StudentHomePage";
import AboutStud from "./AboutStud";

function App() {
  let [isshow, setshow] = useState(true);
  return (
    <div>
      {/* <UseEffect1></UseEffect1>
      {isshow ? <UnmoutingEffect></UnmoutingEffect> : null}
      <button
        onClick={() => {
          setshow(!isshow);
        }}
      >
        update show
      </button> */}
      {/* <FormHanding></FormHanding>
      <UpdateUseEffect></UpdateUseEffect> */}
      {/* <FormCreate></FormCreate> */}

      {/* <BrowserRouter>
        <NavBar></NavBar>
        <Routes>
          <Route path="/home" element={<Home></Home>}></Route>
          <Route path="/aboutUs" element={<AboutUs></AboutUs>}></Route>
          <Route path="/service" element={<Service></Service>}></Route>
          <Route
            path="*"
            element={
              <h1>
                <b>404 page not found</b>
              </h1>
            }
          ></Route>
          <Route path="/user/:id/:name" element={<User></User>}></Route>
        </Routes>
      </BrowserRouter>  */}
      {/* <FormValidation></FormValidation>
      <InlineCss></InlineCss>
      <Bootstrap></Bootstrap> */}
      {/* <PracticeAll></PracticeAll> */}
      {/* <GetUserDetails></GetUserDetails> */}
      {/* <GetStudent></GetStudent> */}

      {/* <BrowserRouter>
        <Routes>
          <Route
            path="/updatestuddata"
            element={<StudUpdate></StudUpdate>}
          ></Route>
        </Routes>
        <AddStudentCom></AddStudentCom>
      </BrowserRouter> */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<StudentHomePage />} />
          <Route path="/about" element={<AboutStud></AboutStud>} />
          <Route path="/students" element={<AddStudentCom />} />
          <Route path="/viewstudents" element={<ViewStudents />} />
          <Route
            path="/update_stud/:id"
            element={<StudUpdate></StudUpdate>}
          ></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
