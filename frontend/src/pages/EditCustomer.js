import {useState,useEffect} from "react"
import {useParams} from "react-router-dom"
import API from "../services/api"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import "../styles/dashboard.css"

function EditCustomer(){

const {id} = useParams()

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")
const [company,setCompany] = useState("")

useEffect(()=>{
loadCustomer()
},[])

const loadCustomer = async()=>{

const res = await API.get("/customers")

const customer = res.data.find(c=>c._id===id)

setName(customer.name)
setEmail(customer.email)
setPhone(customer.phone)
setCompany(customer.company)

}

const updateCustomer = async(e)=>{
e.preventDefault()

await API.put("/customers/"+id,{
name,email,phone,company
})

window.location="/customers"
}

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="content">

<Navbar/>

<div className="container mt-4">

<h2>Edit Customer</h2>

<form onSubmit={updateCustomer}>

<input
className="form-control mb-3"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
className="form-control mb-3"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
className="form-control mb-3"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<input
className="form-control mb-3"
value={company}
onChange={(e)=>setCompany(e.target.value)}
/>

<button className="btn btn-primary">
Update
</button>

</form>

</div>

</div>

</div>

)

}

export default EditCustomer