import React from "react";

export function MappingList(){
    let tasks=['Html','Css','js'];
    return <>
    <ul>
        {tasks.map((task,index) =><li key={index} >task</li>)}
    </ul>
    </>
}