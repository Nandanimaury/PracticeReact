import React from 'react'
import { Link, NavLink , Outlet} from 'react-router-dom'
import './Navbar.css';

function College() {
  return (
    <>
      <div className="college" style={{ textAlign: 'center' }}>
        <h1>Come for admission</h1>
       <h2>  <Link to="/">Go to home</Link></h2>
        <NavLink className='link' to="/">Student</NavLink>
        {/* <NavLink className='link' to="Student">Student</NavLink> */}
        <NavLink className='link' to="Departmant">Department</NavLink>
        <NavLink className='link' to="Details">College Detail</NavLink>
        <Outlet />
      </div>
    </>
  )
}

export default College
