import React, { useState,useMemo } from 'react'

function Usememo() {
  const [number,setNumber]=useState(0);
  const [counter,setCounter]=useState(0)

  const squareFn=(num)=>{
    console.log("square is calculated");
    return num*num;
    
  }

  const result = useMemo(()=>{ return squareFn(number)},[number])

 
  return (
    <div>
      <input type="text" value={number} onChange={(e)=>{setNumber(e.target.value)}}/>
      <h1>Result-{result}</h1>
     

      <h2>{counter}</h2>
      <button onClick={()=>{setCounter(counter+1)}}>Incriment</button>
    </div>
  )
}

export default Usememo
