import React, { useState } from "react";

export default function Square(prop){

 
    return(
<button id={prop.id} className={prop.gridid} key={prop.id} onClick={prop.onClick} style={{backgroundColor:prop.gridid%2===0? "#abd7f7":"#f7e0ab", fontSize:"25px"}}>{prop.value}</button>
    )
}