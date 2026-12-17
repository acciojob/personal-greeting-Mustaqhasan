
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
      <input value={name} onChange={(e)=>{setName(e.target.value)}}/>
{
  name.trim() != "" && (<h3>Hello,{name}!</h3>)
}
    </div>
  )
}

export default App
