import { useState } from "react";
import API from "../services/api";

function Register() {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try{

      await API.post("/auth/register",{name,email,password})

      alert("Registration successful 🎉")
      window.location="/"

    }catch(error){
      console.log(error.response?.data)
      alert("Registration failed")
    }
  }

  return(

    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{background:"linear-gradient(135deg,#4facfe,#00f2fe)"}}
    >

      <div className="card shadow-lg p-4" style={{width:"500px",borderRadius:"15px"}}>

        <div className="text-center mb-4">
          <h3 className="fw-bold">Register Account</h3>
          <p className="text-muted">Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              className="form-control"
              placeholder="Enter your name"
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Create a password"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-success w-100 py-2">
            Register
          </button>

          <div className="text-center mt-3">
            <small className="text-muted">
              Already have an account? <a href="/">Login</a>
            </small>
          </div>

        </form>

      </div>

    </div>

  )

}

export default Register