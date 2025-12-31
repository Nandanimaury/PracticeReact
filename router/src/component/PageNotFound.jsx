import React from 'react'
import { Link } from 'react-router'

function PageNotFound() {
  return (
    <>
    <div style={{textAlign:"center"}}>
    <h1>Page Not Found</h1>
    <h2>404 ERROR</h2>
    <Link to= "/"> Go To Home pr.....</Link>
    </div>
    </>
  )
}

export default PageNotFound