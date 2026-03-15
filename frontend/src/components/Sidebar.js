import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaUserPlus, FaSignOutAlt } from "react-icons/fa";

function Sidebar() {

const location = useLocation()

return (

<div className="sidebar">

<h4 className="logo">CRM</h4>

<ul className="menu">

<li className={location.pathname === "/dashboard" ? "active" : ""}>
<Link to="/dashboard">
<FaTachometerAlt className="icon"/>
<span>Dashboard</span>
</Link>
</li>

<li className={location.pathname === "/customers" ? "active" : ""}>
<Link to="/customers">
<FaUsers className="icon"/>
<span>Customers</span>
</Link>
</li>

<li className={location.pathname === "/add" ? "active" : ""}>
<Link to="/add">
<FaUserPlus className="icon"/>
<span>Add Customer</span>
</Link>
</li>

<li className="logo-item">
<button
className="logout-btn "
onClick={()=>{
localStorage.removeItem("token")
window.location="/"
}}
>
<FaSignOutAlt className="icon"/>
<span>Logout</span>
</button>
</li>

</ul>

</div>

)

}

export default Sidebar