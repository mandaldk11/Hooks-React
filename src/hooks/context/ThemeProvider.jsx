import { createContext, useContext, useState } from "react";
// step-01 create context
export const ThemeContext=createContext(null);
// create provider
export const ThemeProvider =({children})=>{
  const [theme,setTheme]=useState('light')
  const toggleTheme=()=>{
    setTheme((prev)=> prev ==="light"?"dark":"light")
  }
  return(
    <ThemeContext.Provider value={{theme,toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

//custom hook-
export function useTheme(){
 const context= useContext(ThemeContext)
 if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
 return context
}