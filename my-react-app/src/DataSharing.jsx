import {React,useState,useEffect} from "react"
 import axios from 'axios'
const DataSharing=()=>{
    
    // const[name,setName] = useState(localStorage.getItem("name") || "")
    const [storage,setStorage]=useState({
        id:sessionStorage.getItem("id")||"",
        name:sessionStorage.getItem("name")||"",
        price:sessionStorage.getItem("price")||"",
        decs:sessionStorage.getItem("desc")||"",
    })
    const handleChange=(e)=>{
        // setName(e.targer.value)
        setStorage({...storage,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name, e.target.value)
    
    }
     const postData=() =>{
        axios.get('https://localhost:5000/addProduct ',storage)
    
     }
      useEffect(() => {
  axios.get("http://localhost:5000/addProduct")
    .then(res => console.log(res.data));
}, []);

    return(
        <>
        <form>

        <input name="id" onChange={handleChange} value={storage.id}/><br/>
        <input name="name" onChange={handleChange} value={storage.name}/><br/>
        <input name="price" onChange={handleChange} value={storage.price}/><br/>
       
        <input name="decs" onChange={handleChange} value={storage.decs}/> <br/>
        

        <button type ="sumbit">POST</button>
        </form>
        
        </>
    )
}

export default DataSharing;