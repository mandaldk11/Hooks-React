
// step-02 - create userprovider
import React, { useState } from 'react'
import UserContext from './UserContext.js'
function UserProvider({children}) {
  const[user,setUser]=useState()
  return (
    <UserContext.Provider value={{user,setUser}}>
        {children}
    </UserContext.Provider>
  )
}

export default UserProvider
