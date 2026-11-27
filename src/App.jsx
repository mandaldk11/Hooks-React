import React, { useState } from 'react'
import Login from './component/Login.jsx'
import Profile from './component/Profile.jsx'
import {ThemeProvider} from './hooks/context/ThemeProvider.jsx'



function App() {
  // const {theme,setTheme}=useTheme()

  return (
    <ThemeProvider>
      
      <Login/>  
      <Profile/>
     
    </ThemeProvider>
  )
}

export default App
