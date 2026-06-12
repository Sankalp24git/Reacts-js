import React, { useEffect, useRef, useState } from 'react'

function HookUseRef2() {

    const [inputValue,setInputValue]=useState("");
    // const [count,setCount]=useState(0);
    const count = useRef(0);

    // useEffect(()=>{
    //     setCount(count+1);
    // },[])

    useEffect(()=>{
        count.current=count.current+1;
    })
  return (
    <div>
      <label htmlFor=''>Enter Name: </label>
      <input type='text' placeholder='Enter name' value={inputValue} onChange={(e) => setInputValue(e.target.value)}></input>
      <h2>Render Count: {count.current}</h2>
      <h2>Datet: {inputValue}</h2>
    </div>
  )
}

export default HookUseRef2
