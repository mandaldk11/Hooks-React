import React from 'react'

function Header() {
  console.log("header rendered...");
  
  return (
    <div>
      <h1>Header component</h1>
    </div>
  )
}

export default React.memo(Header)
