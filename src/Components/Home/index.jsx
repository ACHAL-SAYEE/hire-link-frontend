import React, { useEffect, useState } from "react";
import Loader from "react-loader-spinner";
import "react-loader-spinner/dist/loader/css/react-spinner-loader.css";
import Cookies from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = Cookies.get("HireLinkID");
        if (!token) return navigate("/login");

        const response = await fetch(`/api/status`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          if (!data.isVerified) {
            return navigate("/verify", { state: { data } });
          }

          setUserData(data);
          console.log("data 12 ",data)
          setIsLoading(false);
        } else {
          const error = await response.text();
          console.log(error);
        }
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
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // 📤 Upload file to API
  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first!");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      toast.error("Only PDF files are allowed.");
      return;
    }

    try {
      const token = Cookies.get("HireLinkID");
      const formData = new FormData();
      formData.append("resume", selectedFile);

      const response = await fetch("/api/upload-resume", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        toast.success("Resume uploaded successfully!");
        setUserData((prev) => ({ ...prev, resumeLink: data.resumeLink }));
      } else {
        const err = await response.text();
        toast.error(`Upload failed: ${err}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while uploading.");
    }
  };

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
      <div className="welcome">
        <h2>Welcome, {userData.name}!</h2>
        <p>Role: {userData.role}</p>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">
        {userData.role === "jobseeker" ? (
          <>
            <div className="card">Jobs Applied: 0</div>
            <div className="card">
              <Link to="/jobs" className="btn">
                View Jobs
              </Link>
             
            </div>
          </>
        ) : (
          <>
            <div className="card"><p>Jobs Posted: {userData.jobCount}</p>
               <Link className="btn" to="/posted-jobs">
                View 
              </Link>
            </div>
            <div className="card">
              <Link to="/post-job" className="btn">
                Post Job
              </Link>
            
            </div>
          </>
        )}
        <div className="card">
          <Link to="/profile" className="btn">
            Update Profile
          </Link>
        </div>
      </div>

      {/* Resume Upload */}
      {userData.resumeLink===null && userData.role=="jobseeker" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "50px",
          }}
        >
          <h3>Upload your resume to see jobs</h3>
          <input type="file" accept="application/pdf" onChange={handleFileChange} />
          <button onClick={handleUpload} style={{ marginTop: "10px" }}>
            Upload
          </button>
        </div>
      )}
      {/* Resume Upload or Jobs List */}
{userData.resumeLink!=null && userData.role=="jobseeker" &&  (
  <div className="jobs-list" style={{ marginTop: "30px" }}>
    <h2>Available Jobs</h2>
    {userData.jobs && userData.jobs.length > 0 ? (
      <div className="dashboard-cards">
        {userData.jobs.map((job,index) =>
        {
            let applied=job.appliedBy.includes(userData.userId)
            let btnclass=!applied?"apply-btn":"apply-btn applied"
            return (
          <div className="card2" key={job._id}>
            <button className={btnclass} disabled={applied}
            onClick={()=>{
                 let newUserData={...userData}
                if(applied){
                    let ind= newUserData.jobs[index].appliedBy.findIndex((item)=>{
                        return item==userData.userId
                    })
                    if(ind!=-1){
                  newUserData.jobs[index].appliedBy.splice(ind,1);

                    }

                }
                else{
                    newUserData.jobs[index].appliedBy.push(userData.userId)
                }
                setSelectedFile(newUserData)
                  const token = Cookies.get("HireLinkID");
                  if (!token) return navigate("/login");

         console.log("{id:job.id} ",{id:job.id})
                fetch("/api/apply",{
                    method:"PUT",
                    headers: { Authorization: `Bearer ${token}`,
                "Content-Type": "application/json", },
                    body:JSON.stringify({id:job._id})
                        
                    
                }).then((response)=>{
                    if(response.ok)
                    toast.success("applied successfully");
                }).catch((e)=>{
                    console.error(e)
                })
            }}
            >{applied?"Applied":"Apply"}</button>
            <h3 style={{marginBottom:'15px'}}>{job.title}</h3>
            <p style={{marginBottom:'15px'}}>{job.location}</p>
            <p style={{marginBottom:'15px'}}>Salary: {job.salary} INR</p>
            <p >{job.description}</p>
          </div>
        )
        } )}
      </div>
    ) : (
      <p>No jobs available yet.</p>
    )}
  </div>
)}

    </div>
  );
};

export default Home;
