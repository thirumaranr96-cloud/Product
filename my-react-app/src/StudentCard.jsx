import React, { useState } from 'react'

const studentCard = ({student}) => {
    const [hide,sethide]=useState(true);
  return (
    <div>
        {hide && 
        <>
        <h1>{student.id}</h1>
        <h1>{student.name}</h1>
        <h1>{student.username}</h1>
        <h1>{student.email}</h1>
        <h1>{student.address.zipcode}</h1></>
        }
        <button onClick={()=>{sethide(!hide)}}>{hide ?"show":"hide"}</button>
        {!student && <p>un avaible</p>}
    </div>
  );
}

export default studentCard