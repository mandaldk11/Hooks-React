import React, { useContext, useState } from 'react'
import UserContext from '../hooks/context/UserContext.js'
import { useTheme } from '../hooks/context/ThemeProvider.jsx'
function Login() {
  const {theme,toggleTheme}=useTheme()
  const [username,setUserName]=useState("")
  const {setUser} = useContext(UserContext)
  // console.log(user);
  const handleSubmit=(e)=>{
    e.preventDefault(
      setUser(username)
    )
  }
 
  
  return (
    <div style={{backgroundColor:theme==='light'?'red':"dark"}}>
      <h1>Login</h1>
      <input type="text" name='username' value={username} onChange={(e)=>{setUserName(e.target.value)}}/>
      <button onClick={handleSubmit}>Submit</button>
      <button onClick={toggleTheme}>Toogle-theme</button>
    </div>
  )
}

export default Login
