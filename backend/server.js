import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import taskRouters from "./routes/taskRouters.js"
dotenv.config()
const app=express()
app.use(express.json())
app.use(cors())
app.use("/api/user",userRoutes)
app.use("/api/tasks", taskRouters);

await connectDB();



app.get("/", (req, res) => {
  res.send("API Working");
});



const PORT = process.env.PORT || 4000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT} and running at http://localhost:${PORT}`);
});