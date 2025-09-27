import React, { useEffect, useState } from "react";
import Loader from "react-loader-spinner";
import "react-loader-spinner/dist/loader/css/react-spinner-loader.css";
import Cookies from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { useNavigate, Link } from "react-router-dom";

const PostedJobs = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      try {
        setIsLoading(false)
      } catch (e) {
        console.log(e);
      }
    };
    checkUser();
  }, [navigate]);

  const logout = () => {
    Cookies.remove("HireLinkID");
    navigate("/login");
  };

  // 📂 Handle file selection
  

  // 📤 Upload file to API

  if (isLoading)
    return (
      <div className="d-flex align-items-center justify-content-center vh-100">
        <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
      </div>
    );

  return (
    <div className="home-page">
      <ToastContainer />

      {/* Topbar */}
      <div className="topbar">
        <div className="logo">HireLink</div>
        <button className="logout-btn" onClick={logout}>
          Log out
        </button>
      </div>

      {/* Welcome Greeting */}
     


    </div>
  );
};

export default PostedJobs;
