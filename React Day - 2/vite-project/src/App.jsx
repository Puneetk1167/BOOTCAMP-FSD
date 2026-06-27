import React, { useState } from 'react'

const App = () => {
  const[count,setCount]=useState(0)
  const handelClick=()=>{
    console.log("clicked")
    setCount(count-1)
  }
  return (
    <>
    <div>App</div>
    <h1>{count}</h1>
    <button onClick={handelClick}>Click</button>
    </>
  )
}
export default App