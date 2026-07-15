import Task from "../model/task.js";

export const addTask = async (req, res) => {
  try {
    const { title, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    const newTask = await Task.create({
      title,
      status,
      dueDate,
      user: req.user,
    });

    res.status(201).json({
      message: "Task added",
      task: newTask,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user });

    res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(400).json({ message: " No task found " });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
export const updateTask = async (req, res) => {
  try {
    const {title,status,dueDate}=req.body;
    const task=await Task.findByIdAndUpdate(
    req.params.id,{title,status,dueDate},{new:true}
    )
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
