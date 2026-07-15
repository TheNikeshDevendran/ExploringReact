import React, { useState } from "react";

export function HandleInput(){
    let [input,setInput] =useState("");

    function handleInput(event){
        setInput(event.target.value);
    }
    return <>
      <input type="text" onChange={handleInput}/>
      <h3>Output:{input}</h3>
    </>
}