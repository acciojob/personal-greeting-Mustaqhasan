
import React from "react";
import './../styles/App.css';

const App = () => {
  const [name,setName]=React.useState("")

  // if(name==""){
  //   return (
  //     <div>
  //       <input onChange={(e)=>{setName(e.target.value)}}/>
  //     </div>
        
  //   )
  // }
  return (
    <div>
  {
    name.length > 0 ? <div><input onChange={(e)=>{setName(e.target.value)}}/>
        <p>{`Hello ${name}!`}</p></div> : <div><input onChange={(e)=>{setName(e.target.value)}}/></div>
  }
        
    </div>
  )
}

export default App
