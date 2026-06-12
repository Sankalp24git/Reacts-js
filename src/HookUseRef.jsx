import React, { useEffect, useRef } from "react";

function HookUseRef() {
  // const newRef = useRef();
  const firstRef = useRef();
  const secondRef = useRef();

  useEffect(() => {
    console.log(firstRef);
    console.log(secondRef);
    firstRef.current.focus();
    firstRef.current.style.color='red';
    firstRef.current.style.backgroundColor='yellow';
    // console.log(newRef.current.innerHTML);
  });

  // const handleHeading = () =>{
  //     newRef.current.style.color='red';
  //     newRef.current.style.fontFamily='cooper';
  //     newRef.current.hidden=true;
  // }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Full Name is ", firstRef.current.value, secondRef.current.value);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Enter First Name: </label>
        <input type="text" ref={firstRef} placeholder="First name"></input>
        <br></br>
        <label htmlFor="">Enter last Name: </label>
        <input type="text" ref={secondRef}  placeholder="Last name"></input>
        <br></br>
        <input value="submit" type="submit"></input>
      </form>
      {/* <h1 ref={newRef}>Learning Never Ends</h1>
        <button onClick={handleHeading}>Click</button> */}
    </div>
  );
}

export default HookUseRef;
