import React from 'react'
import Studentcard from './studentcard.jsx'
const studentLists = ({ student , loading }) => {
  return (
    <div>
      <h1>student</h1>
      {loading ? <p>Loading products...</p> : 
      student.map((students) => (
        <Studentcard key={students.id} student={students} />
      ))}
    </div>
  );
}
export default studentLists;