import React, { useState } from 'react'

const Sample = () => {
    const[inputvalue,setInputvalue]=useState("")
    const[greet,setGreet]=useState("")
    const handleClick=()=>{
        setGreet(inputvalue)

    }
  return (
    <div>
      <label htmlFor="name">Name:</label>
      <input  id="name" type="text" placeholder='Type your name' value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)}/>
      <button onClick={handleClick} >click me</button>
      <p>{greet}</p>
    </div>
  )
}

export default Sample
