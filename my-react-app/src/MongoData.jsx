import axios from 'axios'
import React from 'react'
import { useState } from 'react'

function MongoData() {
    const [value,setvalue]=useState({name:'',email:'',pass:''});
    const [names,setNames]=useState({name:'',email:'',pass:''});
    
    function handle(e){ 



      setvalue({...value,[e.target.name]:e.target.value})
    console.log(value)
  }
  // function handle(e){
   // setNames({...names,[e.target.name]:e.target.value})
   //}
  function mass(e){
      setNames({...names,[e.target.name]:e.target.names})
    console.log(names);
     const addItem = ()=>{
        axios.post('http://localhost:8000/add',value)
    }
  }
   const AddItem= async()=>{
    const combinedData=[value,names];
     console.log("sending:",combinedData)
   }
    
  return (
    <div>
        name:<input onChange={handle} name="name"/>
        email:<input onChange={handle} name="email"/>
        password<input onChange={handle} name="pass"/>
        <button variant={'outlined'} onClick={addItem}>post</button>

         name:<input onChange={mass} name="name"/>
        email:<input onChange={mass} name="email"/>
        password<input onChange={mass} name="pass"/>
        <button variant={'outlined'} onClick={addItem}>post</button>

    </div>
  )
}

export default MongoData





// http://172.20.160.2:1000/portal?72e109940d116c93