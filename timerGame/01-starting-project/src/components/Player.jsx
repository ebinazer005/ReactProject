import { useState, useRef } from "react";

export default function Player() {

  const [name,setName]=useState('');

  const getName=useRef();

  
  function UpdateName(){
      setName(getName.current.value)
      
  }
  console.log(name);
  return (
    <section id="player">
      <h2>Welcome  {name == '' ? ' Unknown Player' : name }</h2>
      <p>
        <input  ref={getName} type="text" />
        <button onClick={UpdateName}>Set Name</button>
      </p>
    </section>
  );
}
