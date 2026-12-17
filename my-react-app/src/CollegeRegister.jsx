import react from 'react'
import './login.jsx'
import './App.css';
//import './MongoData.jsx '
function CollegeRegister() {
     
  return (
    <div className="container">
       <h1> Create Account</h1>
       <h2> create your new account</h2><br/>
    

      <form>
        <input type="text" placeholder="Student Name" /><br/>
<label> enter your emailID</label>
        <input type="email" placeholder="Email" /><br/>
  <label> enter your valid phone number</label>
        <input type="phonemunber" placeholder="Phone Number" /><br/>
        <input type='date' placeholder="DOB"/><br/>
        <select>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            {/* <option>transgender</option> */}
        </select>
        <label>choose your department</label>
        <select>
          <option value="">Select Department</option>
          <option>IT</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>AIDS</option>
          <option>AGRI</option>
        </select><br/>

        <select>
          <option value="">Select Year</option>
          <option>I Year</option>
          <option>II Year</option>
          <option>III Year</option>
          <option>IV Year</option>
        </select><br/>
  
        <input type="mark" placeholder="mark" /><br/>
       

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default CollegeRegister;
