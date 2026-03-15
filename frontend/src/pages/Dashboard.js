import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "../styles/dashboard.css";

function Dashboard(){

const [customers,setCustomers] = useState([])

useEffect(()=>{
loadCustomers()
},[])

const loadCustomers = async ()=>{

try{

const res = await API.get("/customers")

setCustomers(res.data)

}catch(err){

console.log(err)

}

}

const totalCustomers = customers.length

const newCustomers = customers.filter((c)=>{
const today = new Date().toDateString()
return new Date(c.createdAt).toDateString() === today
}).length

const revenue = totalCustomers * 100

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="content">

<Navbar/>

<div className="container mt-4">

<h2>Dashboard</h2>

<div className="row mt-4">

<div className="col-md-4">
<div className="card shadow p-3">
<h5>Total Customers</h5>
<h2>{totalCustomers}</h2>
</div>
</div>

<div className="col-md-4">
<div className="card shadow p-3">
<h5>New Customers</h5>
<h2>{newCustomers}</h2>
</div>
</div>

<div className="col-md-4">
<div className="card shadow p-3">
<h5>Revenue</h5>
<h2>${revenue}</h2>
</div>
</div>

</div>

</div>

</div>

</div>

)

}

export default Dashboard