import React from 'react'
import { Link } from 'react-router'

function UserList() {
    const userdata = [
        {id:1,name:'Nandani'},
        {id:2,name:'Farheen,pari'},
        {id:3,name:'Sonam'},
        {id:4,name:'Hemlata,muskan'},
        {id:5,name:'Ifra'},
        {id:6,name:'Kaviti'},
        {id:7,name:'Priya'}
    ]
  return (
    <div style={{margin:"20px"}}><h1>UserList</h1>
    {
        userdata.map((item)=>(
            <div>
                <h4><Link to={"/user/" + item.id}>{item.name}</Link></h4>
            </div>
        ))
    }
    </div>
  )
}

export default UserList