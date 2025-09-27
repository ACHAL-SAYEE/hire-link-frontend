import React from "react";
import "./index.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Cookies from "js-cookie";

function Register() {
  const [userDetails, setUserDetails] = useState({ role: "recruiter" });
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      console.log("userDetails 123",userDetails)
      const response = await fetch(`/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      });
      if (response.ok) {
        
          navigate("/verify", { state: { email: userDetails.email } });
      } else {
        const data = await response.text();
        toast.error(`${data}`);
      }
    } catch (e) {}
  };
  const onChangeDetails = (e) => {
    if (e.target.name == "role") {
      console.log("sdfgh",e.target.value,e.target.name);
      setUserDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    } else {
      setUserDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
  };

  return (
    <div className="bg">
      <ToastContainer />
      <h1 className="heading">HireLink</h1>
      <div className="boxy">
        <p className="p2">Create your HireLink Connect account</p>
        <form onSubmit={handleRegister} className="ui">
          {/* <div style={{alignItems:"flex-start"}}> */}
   {/* <label style={{ alignSelf: "flex-start" }}>Email address</label> */}
            <input
              className="field2"
              placeholder="name"
              onChange={onChangeDetails}
              name="name"
              required
            />
            <input
              className="field2"
              placeholder="email"
              onChange={onChangeDetails}
              name="email"
              required
              type="email"
            />

          <input
            className="field2"
            placeholder="Password"
            onChange={onChangeDetails}
            type="password"
            name="password"
            required
          />
          {/* </div> */}
       
          <select className="field2" name="role" onChange={onChangeDetails}>
            <option value="" disabled>select a option</option>
            <option value="recruiter">recruiter</option>
            <option value="jobseeker">jobseeker</option>
          </select>
         
          <button className="login-btn" type="submit">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
