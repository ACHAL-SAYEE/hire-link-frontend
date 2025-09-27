import React, { useState } from "react";
import { useLocation ,useNavigate,Link} from "react-router-dom";
import "./index.css"
function Verify() {
  const location = useLocation();
  const navigate=useNavigate()
  const email = location.state ? location.state.email : null;
  const [otp, setOtp] = useState("");
  const onVerify = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      });
      if (response.ok) {
        // const data = await response.text();

       
        navigate("/login");
      } else {
        const data = await response.text();
        toast.error(`${data}`);
      }
    } catch (e) {}
  };
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}} className="bg">
      <h1>verify your account</h1>
      <p style={{marginTop:'50px'}}>
        Check your email and verify account to use the platform
      </p>
      <Link to="/">
            <button className="bx">Home</button>

      </Link>
    </div>
  );
}

export default Verify;
