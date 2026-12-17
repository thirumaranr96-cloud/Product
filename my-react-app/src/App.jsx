//
//import { useState, useEffect } from "react";
//import Student from 'Student.jsx'
//
//
//
//function App() {
//
//  const [count, setCount] = useState(0);
//
//  useEffect(() => {
//    console.log("Page Loaded");
//  }, []);
//
//  return (
//    <div> 
//      <h1>My Student Webpage</h1>
//
//      <Student
//        name="Thirumaran"
////        department="IT"
////      />
////
////      <h2>Counter: {count}</h2>
////
////      <button onClick={() => setCount(count + 1)}>
////        Click Me
////      </button>
////    </div>
////  );
////}
//
////export default App;
//
//import {React,useEffect,useState} from "react";
//
//import Chip from '@mui/material/Chip';
//import axios from 'axios';
//import './App.css'
//
//const App=()=>{
//
//    const[val, setVal] = useState([])
//     const[search, setSearch] = useState("")
//
//    function track(e){
//       setSearch(e.target.value);
//    }
//
//    useEffect(()=>{
//      axios.get("http://localhost:8000/")
//      .then((res)=> setVal(res.data))
//    },[])
//
//    const movies=()=>{
//      axios.post("http://localhost:8000/movies",
//        {
//          name:"dc",
//          date:2026
//        }
//      )
//    }
//
//    return(
//      
//        <div className="header">
//        <div className="container">
//
//        <div>OrderID: <input placeholder="Search order by ID" onChange={track}/> </div>
//
//        {search.length > 4 ?
//          val.filter((item) => item.orderID.toString().includes(search))
//        .map((p)=>{
//        return(
//            <>
//          <div className="color"> 
//          <div>Order ID: {p.orderID}</div>  <br/>
//
//            <div>Name: {p.name}<br/>
//            Contact: {p.contact}<br/>
//            Location: {p.orderLoc}<br/></div> <br/>
//
//           <div> Payment: {p.orderPay}<br/>
//            Price: {p.price}<br/></div>
//            </div>
//        <div className="status">
//         <Chip style={p.orderStatus =="confirmed" || p.orderStatus =="in transit" || p.orderStatus =="out of delivery" || p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}}variant="outlined"/> Confirmed.  <br/>
//         <Chip style={p.orderStatus =="delivered" ||p.orderStatus =="in transit" ||p.orderStatus =="out of delivery" ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> In Transit. <br/> 
//         <Chip style={p.orderStatus =="out of delivery" ||p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> Out for Delivery. <br/>
//         <Chip style={ p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> Delivered.
//         </div>
//          
//            </>)
//            
//        }):"No order found"
//      }
//
//         
//        
//
//        </div>
//        <button onClick={movies}>adduser</button>
//        </div>
//
//       
//        
//    
//    )
//}
//
//export default App
 
//  import react from 'react'
//  import  DataSharing from './DataSharing.jsx'
//  //import './Register.jsx'
//  //import './Admin.jsx'
//  function App()
//  {
//   return(
//     // <> <Register/></>
//     <><DataSharing/></>
//   )
//  } export default App

import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddProduct from "./AddProduct";
import ShowProduct from "./ShowProduct";
import OrderTracking from "./OrderTracking";

function Home() {
    return (
        <div>
            <h1>Product Management</h1>
            <Link to="/add">Add Product</Link><br />
            <Link to="/show">Show Product</Link><br />
            <Link to="/orders">Order Tracking</Link>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> |
                <Link to="/add">Add Product</Link> |
                <Link to="/show">Show Product</Link> |
                <Link to="/orders">Orders</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<AddProduct />} />
                <Route path="/show" element={<ShowProduct />} />
                <Route path="/orders" element={<OrderTracking />} />
            </Routes>
        </BrowserRouter>
        // <AddProduct />
    );
}

export default App;
