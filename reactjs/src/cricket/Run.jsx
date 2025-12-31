import React, { useState } from 'react'

export default function Run() {
    let [run , setRun] = useState(0)
     let [wicket , setWicket] = useState(0)
      let [ball , setBall] = useState(0)
      function setRun1(value) {
        setRun(prev => prev + value)
        setBall(prev => prev + 1)
        
      }
      function setWicket1() {
        setWicket(prev => prev + 1)
        setBall(prev =>prev + 1)
        
      }
    
  return (
    <>
    <h1> 🏏 Cricket Score Board 🏏</h1>
    <h1>Run : {run} </h1>
    <h1>Wicket : {wicket}</h1>
    <h1>ball : {ball}</h1>
    
    
    <button onClick={()=>setRun1(1)}>Run = 1</button>
    <button onClick={()=>setRun1(4)}>Run = 4</button>
    <button onClick={()=>setRun1(6)}>Run = 6</button>
    <button onClick={setWicket1}>Wicket</button>
    
    </>
  )
}
