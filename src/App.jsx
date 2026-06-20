import { Routes, Route } from "react-router-dom"
import { useState } from "react";
import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import JobDetails from "./pages/JobDetails";
import FavoriteJobs from "./pages/FavoriteJobs";
import AppliedJobs from "./pages/AppliedJobs";



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/jobs" element={<Jobs/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/Job/:id" element={<JobDetails/>}/>
       <Route
          path="/applied-jobs"
          element={<AppliedJobs />}
        />

        <Route
         path="/favorite-jobs"
         element={<FavoriteJobs />}
        />

      </Routes>
    
      
    </>
  )
}

export default App
