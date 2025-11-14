import React from 'react'
import padsData from "./PadsData"
import Pad from './Pad'
export default function App(prop) {

  const [pads, setPads] = React.useState(padsData)
  const buttonElements = pads.map(pad => (
   <Pad 
  id = {pad.id}
   key={pad.id} 
   color = {pad.color}
   on = {pad.on}
   Clicked = {toggle}
   
   
   />
)) 

function toggle (id){
  setPads(
    prevPads => prevPads.map(item => 
    ( item.id === id ? {...item, on:!item.on  } : item  )
    )
  ) 
}

function Switch(){
  setPads(prevPads => prevPads.map(pads => (
       {...pads, on:!pads.on} )))

}
function Turnoff (){
  setPads(prevPads => prevPads.map(item => ({ ...item, on:false }  ))) 
     
}
  
return (
    <>
    <header><h1>Switch Box Stimulant</h1></header>
    <main>
      <div className="button-container">
              {buttonElements}
     </div>
   <div className="toggleContainer">
      <button onClick={Turnoff }>Turn off  Buttons</button>
     <button onClick={ Switch }>Switch Button</button>
   </div>
    </main>
   </>
      )
}
