import React from "react";
import "./index.css";
import { useState,useEffect } from "react";
import { useNavigate,Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Cookies from "js-cookie";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const mastiToken = Cookies.get("HireLinkID");
    if (mastiToken !== undefined) {
      return navigate("/");
    }
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await response.json();

        Cookies.set("HireLinkID", data.token, {
          expires: 30,
        });
        navigate("/");
      } else {
        const data = await response.text();
        toast.error(`${data}`);
      }
    } catch (e) {}
  };
  return (
    <div className="bg">
      <ToastContainer />
      <h1 className="heading">HireLink</h1>
      <div className="box">
        <p className="p2">Login in to HireLink Connect</p>
        <form onSubmit={handleLogin}>
          <input
            className="field"
            placeholder="Email address"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
             type="email"
          />
          <input
            className="field"
            placeholder="Password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="password"
            required
          />
          <button className="login-btn" type="submit">
            Log in
          </button>
          <p>No Account? <Link to="/register">clik here</Link> to sign up</p>
        </form>
      </div>
    </div>
  );
};

export default Login;
