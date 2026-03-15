import {useEffect,useState} from "react"
import {Link} from "react-router-dom"
import { FaEdit, FaTrash } from "react-icons/fa"
import API from "../services/api"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import "../styles/dashboard.css"

function Customers(){

const [customers,setCustomers] = useState([])

useEffect(()=>{
loadCustomers()
},[])

const loadCustomers = async()=>{
const res = await API.get("/customers")
setCustomers(res.data)
}

const deleteCustomer = async(id)=>{
await API.delete("/customers/"+id)
loadCustomers()
}

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="content">

<Navbar/>

<div className="container mt-4">

<div className="card shadow-sm customer-card">

<div className="card-header bg-white">
<h4 className="mb-0">Customer List</h4>
</div>

<div className="card-body">

<div className="table-responsive">

<table className="table customer-table">

<thead>
<tr>
<th>Customer</th>
<th>Email</th>
<th>Phone</th>
<th>Company</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{customers.map((c)=>(
<tr key={c._id}>

<td>
<div className="customer-info">
<div className="avatar">
{c.name.charAt(0).toUpperCase()}
</div>
<span>{c.name}</span>
</div>
</td>

<td>{c.email}</td>
<td>{c.phone}</td>
<td>{c.company}</td>

<td>

<Link
to={`/edit/${c._id}`}
className="btn btn-sm btn-warning me-2 action-btn"
>
<FaEdit/>
</Link>

<button
className="btn btn-sm btn-danger action-btn"
onClick={()=>deleteCustomer(c._id)}
>
<FaTrash/>
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>

</div>

)

}

export default Customers