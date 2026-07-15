
import API from "./../api.js";
import { useState ,useEffect} from "react";
import { useNavigate,Link } from "react-router-dom";
import "./Login.css"
function Login(){
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
useEffect(() => {
  const savedEmail = localStorage.getItem("email");

  if (savedEmail) {
    setEmail(savedEmail);
  }
}, []);
const navigate=useNavigate();
const handleLogin=async(e)=>{
    e.preventDefault();
    try{
        const res=await API.post("/user/login",{email,password})
        
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("email",email)
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/task");
        console.log("email");
        console.log("token");
        
        
        console.log(res.data);
       


    }
    catch(error){
        console.log(error.response.data.message);
    }
}
    return (
      <form className="login" onSubmit={handleLogin}>
        <h1>Login</h1>
        <input
          type="email"
          placeholder="enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
        <p className="text-center mt-5">
          Don't have an account?
          <Link to="/register" className="text-amber-700 font-semibold ml-2">
            Register
          </Link>
        </p>
      </form>
    );
}

export default Login