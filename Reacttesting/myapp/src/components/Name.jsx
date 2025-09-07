import React, { useState } from 'react'

const Name = () => {
    const[inputvalue,setInputvalue]=useState("")
    const[greet,setGreet]=useState("")
    const handleClick=()=>{
        setGreet(inputvalue)

    }
  return (
    
    <div>
      <label htmlFor='name'>Name</label>
      <input  id="name" type="text" placeholder='name' value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)}/>
      <button onClick={handleClick} >click me</button>
       <p>{greet}</p>

    </div>
  )
}

export default Name
