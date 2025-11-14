   import React from "react"
   export default function Pad (prop){
   const styles = {
      backgroundColor: prop.color
   }

   const Class = prop.on ? "on" : undefined  
  
      return ( <button style={styles} className= {Class} onClick={() => prop.Clicked(prop.id)}></button>)
   }