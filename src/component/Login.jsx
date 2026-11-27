import React, { useContext, useState } from 'react'
import UserContext from '../hooks/context/UserContext.js'
function Login() {
  const [username,setUserName]=useState("")
  const {setUser} = useContext(UserContext)
  // console.log(user);
  const handleSubmit=(e)=>{
    e.preventDefault(
      setUser(username)
    )
  }
 
  
  return (
    <div>
      <h1>Login</h1>
      <input type="text" name='username' value={username} onChange={(e)=>{setUserName(e.target.value)}}/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
