import React, { useCallback, useState } from 'react'
import Header from '../Header.jsx'

function Usecallback() {
  const [counter,setCounter]=useState(0)
  // const newFn=()=>{} // it will create new instances
  const newFn=useCallback(()=>{},[])  // it will not create new instances
  return (
    <div>
      {/* //it will re-render due to refrencial inequality because new instance of function will create all the time when re-renders happen */}
      <Header newFn={newFn}/> 
      <h1>{counter}</h1>
      <button onClick={()=>{setCounter(counter+1)}}>Inc</button>
    </div>
  )
}

export default Usecallback
