import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from "./Components/Login";
import Register from "./Components/Register";
import Verify from "./Components/Verify";
import Home from './Components/Home';
import { Outlet, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";
import PostJob from './Components/PostJob';
import PostedJobs from './Components/PostedJobs';

function App() {
  const [count, setCount] = useState(0)

  return (
   <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/" element={<ProtectedRoute />}>
        <Route path="" element={<Home />} />
        <Route path='/post-job' element={<PostJob/>}/>
        <Route path='/posted-jobs' element={<PostedJobs/>}/>
      </Route>

      </Routes>
  )
} 

export default App
