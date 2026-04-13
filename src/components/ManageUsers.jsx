import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

function ManageUsers(){

const [search,setSearch] = useState("");
const navigate = useNavigate();

const [users,setUsers] = useState([]);
useEffect(()=>{
    fetch("http://localhost:5000/api/admin/users")
    .then(res=>res.json())
    .then(data=>setUsers(data))
    .catch(err=>console.log(err));
},[]);

const filteredUsers = users.filter(user => {
  const name = user.name?.toLowerCase() || "";
  const email = user.email?.toLowerCase() || "";
  const role = user.role?.toLowerCase() || "";
  const phone = user.phone || "";

  return (
    name.includes(search.toLowerCase()) ||
    email.includes(search.toLowerCase()) ||
    role.includes(search.toLowerCase()) ||
    phone.includes(search)
  );
});
const handleDelete = async(id)=>{
  const confirmDelete = window.confirm("Are you sure you want to delete this user?");
  if(!confirmDelete) return;
    try{
        const res = await fetch(`http://localhost:5000/api/admin/users/${id}`,{
            method:"DELETE"
        });
        const data = await res.json();
        console.log(data);
        // Remove the deleted user from the list
        setUsers(users.filter(user => user._id !== id));
    }
    catch(err){
        console.log(err);
    }
};

const handleEdit = (index) => {
    const newName = prompt("Enter new name:");
    const newEmail = prompt("Enter new email:");
    const newPhone = prompt("Enter new phone:");
    const updatedUsers = [...users];
    updatedUsers[index].name = newName;
    updatedUsers[index].email = newEmail;
    setUsers(updatedUsers);
}
return(

<div className="dashboard">

{/* SIDEBAR */}

<div className="sidebar">

<h2>HireX</h2>
<p className="subtitle">Placement Job Portal</p>

<Link className="menu-item active" to="/manageusers">Manage Users</Link>
<Link className="menu-item" to="/applicants">Applicants</Link>
<Link className="menu-item" to="/post-jobs">Post Jobs</Link>
<Link className="menu-item" to="/admin">Logout</Link>

</div>


{/* MAIN CONTENT */}

<div className="main">

{/* TOP BAR */}

<div className="topbar">

<input
className="search-user"
placeholder="Search users..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

 <div className="top-right">
</div>

</div>

{/* PAGE CONTENT */}

<div className="content">

<h1>Manage Users</h1>


<div className="table-card">

<table className="app-table">

<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Phone</th>
<th>Role</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{filteredUsers.map((user,index)=>(
<tr key={index}>

<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.phone}</td>
<td>{user.role}</td>

<td>
<span className={`status ${(user.status || "").toLowerCase()}`}>
{user.status || "N/A"}
</span>
</td>

<td>
<div className="action-buttons">
<button className="edit-btn" onClick={()=>navigate("/edit-user/" +user._id,{state:{user}})}>Edit</button>
<button className="delete-btn" onClick={()=>handleDelete(user._id)}>Delete</button>
</div>
</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

</div>

</div>

)

}

export default ManageUsers;