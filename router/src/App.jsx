import { Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import About from "./component/About";
import College from "./component/College";
import Login from "./component/Login";
import Student from "./component/Student";
import Departmant from "./component/Department";
import Details from "./component/Details";
import PageNotFound from "./component/PageNotFound";
import UserList from "./component/UserList";
import Userdetail from "./component/Userdetail";

function App() {
  return (
    <>
      {/* <Navbar /> */}
    <Routes>
      
      <Route element={<Navbar />}>
       <Route path="/" element={<Home />} />
       <Route path="/About" element={<About />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/user" element= {<UserList/>}/>
        <Route path="/user/:id" element={<Userdetail/>}/>
      </Route>

      <Route path="/College" element={<College />}>
      {/* <Route path="Student" element={<Student/>}/>  */}
      <Route index element={<Student/>}/>

      {/* by default if hume nested route ke inside college pr click kiya to direct student ka data open 
      ho ya aur koi to uske liye hm index laga dete hain  aur jahan link kiya hain waha jis page pr 
      jana ho uss page ko link kar de*/}

      <Route path="Departmant" element={<Departmant/>}/>
      <Route path="Details" element={<Details/>}/>
      </Route>
    
      {/* <Route path="/*" element={<PageNotFound/>} /> */}

      <Route path="/*" element ={<Navigate to="/Login"/>}/>

      {/* <Route path="/about" element={<h1>About Me</h1>}/> */}
    </Routes>
    </>
  );
}

export default App;
