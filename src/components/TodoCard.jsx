import React, { useState } from "react";

export function TodoCard(){
    let [count,setCount]=useState(0);

    function handeSubmit(){
        setCount(count++);
    }
    return <>
       <h1>Task:{count}</h1>
       <button value='AddTask' onClick={handeSubmit}>AddTask</button>
    </>
}