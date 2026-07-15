// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "./../api.js";
// function AddTask(){
// const [title,setTitle]=useState("");
// const navigate=useNavigate();
// const handleAddTask=async()=>{
//     try{
//         const token=localStorage.getItem("token");
//         if(!token){
//             alert("please login first");
//             return;
//         }
//         const res=await API.post("/tasks/add",{title},{
//             headers:{
//             "Authorization":`Bearer ${token}`
//             }
//         });
//         alert("Task added successfully");
//         navigate("/task");
//         console.log(res.data);
        
        
//     }
//     catch(error){
//         console.log(error.res.message);
        
//     }
// }
// return (
//   <div>
//     AddTask
//     <h1>Add Task</h1>
//     <input
//       type="text"
//       value={title}
//       onChange={(e) => setTitle(e.target.value)}
//       placeholder="enter the tasktitle"
//     />
//     <button onClick={handleAddTask}>Add Task</button>
//   </div>
// );
// }
// export default AddTask