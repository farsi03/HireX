import { TextField, Button, MenuItem, Box, Typography,Paper } from "@mui/material";
import { useNavigate,useLocation } from "react-router-dom";
import { useState } from "react";

function EditUser() {
	const navigate = useNavigate();
	const location = useLocation();
	const user = location.state.user || {};
	console.log("USER:", user);
	console.log("USER ID:", user._id);
	const [status,setStatus] = useState(user.status || "active");	
	const handleUpdate = async(e) => {
		e.preventDefault();
		try{
			const res = await fetch(`http://localhost:5000/api/admin/users/${user._id}`,{
				method:"PUT",
				headers:{
					"Content-Type":"application/json"
				},
				body:JSON.stringify({name,email,phone,role})
			});
			const data = await res.json();
			console.log(data);
			navigate("/manageusers");	
		}
		catch(err){
			console.log(err);
		}
		// handle update logic here
	};
    const[name,setName] = useState(user.name);
    const[email,setEmail] = useState(user.email);
    const[phone,setPhone] = useState(user.phone);
    const[role,setRole] = useState(user.role);
	return (

<Box
sx={{
height:"100vh",
background:"#e6f4ff",
display:"flex",
justifyContent:"center",
alignItems:"center"
}}
>

<Paper
elevation={4}
sx={{
padding:4,
width:400
}}
>

<Typography
variant="h4"
fontWeight="bold"
textAlign="center"
mb={3}
> 
EditUser
</Typography>

<Box
component="form"
onSubmit={handleUpdate}
sx={{
display:"flex",
flexDirection:"column",
gap:2
}}
>

<TextField label="Name" value={name} 
onChange={(e)=>setName(e.target.value)} fullWidth />

<TextField label="Email" value={email} 
onChange={(e)=>setEmail(e.target.value)} fullWidth />

<TextField label="Phone" value={phone} 
onChange={(e)=>setPhone(e.target.value)} fullWidth />

<TextField select label="Role" value={role} 
onChange={(e)=>setRole(e.target.value)} fullWidth>
<MenuItem value="student">Student</MenuItem>
<MenuItem value="admin">Admin</MenuItem>
</TextField>

<Button
variant="contained"
type="submit"
sx={{
mt:1,
background:"#1e88e5"
}}
> 
UpdateUser
</Button>

</Box>

</Paper>

</Box>

);
}

export default EditUser;