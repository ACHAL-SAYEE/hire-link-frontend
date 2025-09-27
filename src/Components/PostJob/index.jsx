import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

const PostJob = () => {
  const [jobDetails, setJobDetails] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setJobDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = Cookies.get("HireLinkID");

    try {
      const response = await fetch("/api/post-job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(jobDetails),
      });

      if (response.ok) {
        toast.success("Job posted successfully!");
        setJobDetails({title: "",
    description: "",
    location: "",
    salary: "",})
        setTimeout(()=>{
        navigate("/");
        console.log("dhfhf")
        },500)
        // Redirect to home/dashboard
      } else {
        const error = await response.text();
        toast.error(error);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="form-container">
      <ToastContainer />
      <h2>Post a New Job</h2>
      <form onSubmit={handleSubmit} className="job-form">
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={jobDetails.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Job Description"
          value={jobDetails.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={jobDetails.location}
          onChange={handleChange}
          required
        />

        <input
        type="number"
        name="salary"
        placeholder="Salary  per year in INR (optional)"
        value={jobDetails.salary}
        onChange={handleChange}
        step="0.01"  // allows decimal values
        min="0"      // optional: only positive numbers
        />

        <button type="submit" className="btn-submit">
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJob;
