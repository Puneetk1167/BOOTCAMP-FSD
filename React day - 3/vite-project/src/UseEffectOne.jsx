import React, { useEffect, useState } from 'react'

const UseEffectOne = () => {
    const[count,setCount]= useState(0)
    const[countTwo,setCountTwo]=useState(0)
useEffect(()=>{
    //Side effect
    alert("Button Clicked")
    // return()=>{
    // //Cleanup Function/Unmounting
    // }
},[count])//Dependency Array

const handleClick=()=>(
    setCount(count+1)
)
const handleAdd=()=>(
    setCountTwo(countTwo+1)
)
  return (
    <>
    <div>UseEffectOne</div>
    <h1>{count}</h1>
    <button onClick={handleClick}>+</button>
     <h1>{countTwo}</h1>
    <button onClick={handleAdd}>+</button>
    </>
  )
}

export default UseEffectOne