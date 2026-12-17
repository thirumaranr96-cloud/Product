import react from 'react'
import {useState} from 'react'



 const login =()=>{
   const [name,SetName] =useState(" ");
    const handleChange =(e)=>{
      localStorage.setItem("name",e.target.value)
      console.log(localStorage.getItem("name"))


    }

   

  return (
    <>
    <form>
      <input name ="name" onChange ={handleChange} value = { localStorage.getItem("name")}/>
    </form>
    </>
  )
 }
  export default login;
