import React, { useState } from "react"

import Button from "./square.jsx"

export default function App(){
    const [select,setSelect] =useState([0,0])

    const[list,setList] = useState(
        [
  { gridId: 1, id: 1, value: "" },
  { gridId: 1, id: 2, value: "" },
  { gridId: 1, id: 3, value: "" },
    { gridId: 2, id: 1, value: "" },
  { gridId: 2, id: 2, value: "" },
  { gridId: 2, id: 3, value: "" },
  { gridId: 3, id: 1, value: "" },
  { gridId: 3, id: 2, value: "" },
  { gridId: 3, id: 3, value: "" },

  { gridId: 1, id: 4, value: "" },
  { gridId: 1, id: 5, value: "" },
  { gridId: 1, id: 6, value: "" },
    { gridId: 2, id: 4, value: "" },
  { gridId: 2, id: 5, value: "" },
  { gridId: 2, id: 6, value: "" },
    { gridId: 3, id: 4, value: "" },
  { gridId: 3, id: 5, value: "" },
  { gridId: 3, id: 6, value: "" },

  { gridId: 1, id: 7, value: "" },
  { gridId: 1, id: 8, value: "" },
  { gridId: 1, id: 9, value: "" },



  { gridId: 2, id: 7, value: "" },
  { gridId: 2, id: 8, value: "" },
  { gridId: 2, id: 9, value: "" },



  { gridId: 3, id: 7, value: "" },
  { gridId: 3, id: 8, value: "" },
  { gridId: 3, id: 9, value: "" },

  { gridId: 4, id: 1, value: "" },
  { gridId: 4, id: 2, value: "" },
  { gridId: 4, id: 3, value: "" },
  { gridId: 5, id: 1, value: "" },
  { gridId: 5, id: 2, value: "" },
  { gridId: 5, id: 3, value: "" },
  { gridId: 6, id: 1, value: "" },
  { gridId: 6, id: 2, value: "" },
  { gridId: 6, id: 3, value: "" },


  { gridId: 4, id: 4, value: "" },
  { gridId: 4, id: 5, value: "" },
  { gridId: 4, id: 6, value: "" },
    { gridId: 5, id: 4, value: "" },
  { gridId: 5, id: 5, value: "" },
  { gridId: 5, id: 6, value: "" },
    { gridId: 6, id: 4, value: "" },
  { gridId: 6, id: 5, value: "" },
  { gridId: 6, id: 6, value: "" },

  { gridId: 4, id: 7, value: "" },
  { gridId: 4, id: 8, value: "" },
  { gridId: 4, id: 9, value: "" },



  { gridId: 5, id: 7, value: "" },
  { gridId: 5, id: 8, value: "" },
  { gridId: 5, id: 9, value: "" },



  { gridId: 6, id: 7, value: "" },
  { gridId: 6, id: 8, value: "" },
  { gridId: 6, id: 9, value: "" },

  { gridId: 7, id: 1, value: "" },
  { gridId: 7, id: 2, value: "" },
  { gridId: 7, id: 3, value: "" },
    { gridId: 8, id: 1, value: "" },
  { gridId: 8, id: 2, value: "" },
  { gridId: 8, id: 3, value: "" },
    { gridId: 9, id: 1, value: "" },
  { gridId: 9, id: 2, value: "" },
  { gridId: 9, id: 3, value: "" },

  { gridId: 7, id: 4, value: "" },
  { gridId: 7, id: 5, value: "" },
  { gridId: 7, id: 6, value: "" },
    { gridId: 8, id: 4, value: "" },
  { gridId: 8, id: 5, value: "" },
  { gridId: 8, id: 6, value: "" },
    { gridId: 9, id: 4, value: "" },
  { gridId: 9, id: 5, value: "" },
  { gridId: 9, id: 6, value: "" },

  { gridId: 7, id: 7, value: "" },
  { gridId: 7, id: 8, value: "" },
  { gridId: 7, id: 9, value: "" },



  { gridId: 8, id: 7, value: "" },
  { gridId: 8, id: 8, value: "" },
  { gridId: 8, id: 9, value: "" },



  { gridId: 9, id: 7, value: "" },
  { gridId: 9, id: 8, value: "" },
  { gridId: 9, id: 9, value: "" }
]

)
function handleClick(id,gridid){
    setSelect([id,gridid])

}

function handleChange(event){
    console.log(event.target.value)
    setList(prev=>prev.map(ele=>({...ele, value: (select[0]===ele.id && select[1]===ele.gridId)?event.target.value:ele.value })))
}
const grid = list.map(val => <Button id={val.id} gridid={val.gridId} value={val.value} onClick={()=>handleClick(val.id,val.gridId)}  />)

return (<>
    <div id="grid">
    {grid}
    </div>
        <h1 id="dispselect">selected box square number :{select[0]} gridbox number : {select[1]}</h1>
    <form>
    
        <label htmlFor="enternumber">enter<input type="text" name="enter number" onChange={handleChange}></input></label>
    </form>
    </>
)

}
