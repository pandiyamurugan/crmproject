import { useState } from "react"
import API from "../services/api"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import "../styles/dashboard.css"

function AddCustomer(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")
const [company,setCompany] = useState("")

const handleSubmit = async(e)=>{
e.preventDefault()

await API.post("/customers",{
name,
email,
phone,
company
})

window.location="/customers"
}

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="content">

<Navbar/>

<div className="container mt-4">

<h2>Add Customer</h2>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="form-control mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
className="form-control mb-3"
placeholder="Phone"
onChange={(e)=>setPhone(e.target.value)}
/>

<input
className="form-control mb-3"
placeholder="Company"
onChange={(e)=>setCompany(e.target.value)}
/>

<button className="btn btn-success">
Add
</button>

</form>

</div>

</div>

</div>

)

}

export default AddCustomer