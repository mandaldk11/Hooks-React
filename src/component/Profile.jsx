import React,{useContext} from 'react'
import UserContext from '../hooks/context/UserContext.js'
function Profile() {
   const {user} = useContext(UserContext)
   if (!user) {
    <h2>Please login...</h2>
   }
  return (
    <div>
      <h1>Welcome User : {user}</h1>
    </div>
  )
}

export default Profile
