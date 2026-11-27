import React from 'react'
// import { Component } from 'react'
import Componentb from './Componentb.jsx'

function Componenta({data}) {
  return (
    <div>
      <h1>hello from component A</h1>
      <Componentb data={data}/>
    </div>
  )
}

export default Componenta
