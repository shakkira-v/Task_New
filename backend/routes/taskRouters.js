import express from "express";
import { addTask, getTasks,deleteTask ,updateTask} from "../controller/taskController.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.post("/add", protect, addTask);
router.get("/get", protect, getTasks);
router.delete("/delete/:id",protect,deleteTask);
router.put("/update/:id",protect,updateTask);
export default router;
