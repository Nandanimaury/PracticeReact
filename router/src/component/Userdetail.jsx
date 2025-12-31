import React from 'react'
import { Link, useParams } from 'react-router'

function Userdetail() {
    const parmdata = useParams(); // react ko dynamic banane ke liye and id psaa karane ke liy useparm ka use karte hain
    console.log(parmdata);
    
  return (
    <div style={{margin:"20px"}}><h1>User id id is {parmdata.id}</h1>
    <h3><Link to='/user'>Back</Link></h3>
    </div>
  )
}

export default Userdetail