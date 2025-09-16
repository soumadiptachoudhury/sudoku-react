import React, { useState } from "react";
import Square from "./square";

export default function GridSquare(prop){
   const [list,setList]=useState( [
  { id: 1, value: "" },
  { id: 2, value: "" },
  { id: 3, value: "" },
  { id: 4, value: "" },
  { id: 5, value: "" },
  { id: 6, value: "" },
  { id: 7, value: "" },
  { id: 8, value: "" },
  { id: 9, value: "" }
])

//()=>handleClick(GridSquare.id)
function handleClick(id,gridid){
    console.log(id,gridid)
}
 
const buttonList = list.map(val => (<Square id={val.id} key ={val.id} value={val.value} gridId={prop.id} onClick={()=>handleClick(val.id,prop.id)}/>))


return (<div className="squareGrid" id={prop.id}> {buttonList}</div> )

}
