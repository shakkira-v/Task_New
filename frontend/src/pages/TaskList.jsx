import React from "react";
import { useEffect, useState } from "react";
import API from "./../api.js";
import { Await, useNavigate } from "react-router-dom";
import logo from "../components/images/todo1.png";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [title, setTitle] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [status, setStatus] = useState("Pending");
  const [editStatus, setEditStatus] = useState("Pending");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dueDate, setDueDate] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDate, setFilterDate] = useState("");
  const [userName, setUserName] = useState("");
  useEffect(() => {
     const user = JSON.parse(localStorage.getItem("user"));

     if (user) {
       setUserName(user.name);
     }
    fetchTasks();
  }, []);
  const navigate = useNavigate();
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/tasks/get", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTasks(res.data.tasks);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure want to delete this task?",
    );
    if (!isConfirmed) {
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/tasks/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/tasks/update/${editId}`,
        {
          title: editTitle,
          status: editStatus,
          dueDate: editDueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setEditId(null);
      setEditTitle("");
      setEditStatus("Pending");
      setEditDueDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };
  const handleAddTask = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("please login first");
        return;
      }
      const res = await API.post(
        "/tasks/add",
        { title, status, dueDate },

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      alert("Task added successfully");
      console.log(res.data);
      setTitle("");
      setShowModel(false);
      setDueDate("");
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };
  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };
  const handleToggle = async (id, currentStatus) => {
    try {
      const token = localStorage.getItem("token");
      const newStatus = currentStatus === "Completed" ? "Pending" : "Completed";
      await API.put(
        `/tasks/update/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Progress calculations
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || task.status === filterStatus;

    const matchesDate =
      filterDate === "" || task.dueDate?.split("T")[0] === filterDate;

    return matchesSearch && matchesStatus && matchesDate;
  });
  return (
    <div>
      <nav className="p-4 shadow-md bg-amber-300">
        <div className="flex items-center justify-between">
          {/* logo */}

          <div className="hidden md:block">
            <h2 className="text-lg font-semibold">Welcome, {userName} 👋</h2>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button
              className="text-white px-4 py-2 rounded-lg bg-amber-800 rounded-b-md shadow-md hover:bg-amber-900 hover:scale-105 transition-all duration-300"
              onClick={() => setShowModel(true)}
            >
              +AddTask
            </button>
            <button
              className="text-white px-4 py-2 rounded-lg bg-amber-800 rounded-b-md"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          {/* Mobile Hamburger */}

          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          <p className="md:hidden text-center font-semibold mt-2">
            Welcome, {userName} 👋
          </p>
        </div>
        {/* Menu Menu */}

        {menuOpen && (
          <div className="flex flext-col gap-3 mt-4 md:hidden">
            <button
              className="text-white px-4 py-2 rounded-lg bg-amber-800 rounded-b-md"
              onClick={() => setShowModel(true)}
            >
              +AddTask
            </button>
            <button
              className="text-white px-4 py-2 rounded-lg bg-amber-800 rounded-b-md"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </nav>
      <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-semibold text-lg">Task Progress</h2>

          <span className="font-bold text-green-600">{progress}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          ></div>
        </div>

        <p className="text-sm text-gray-600 mt-2">
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </div>

      <div className="bg-white shadow-md rounded-xl p-4 mt-5 mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Side */}
        <div className="flex flex-col md:flex-row gap-3 flex-1">
          {/* Search */}
          <input
            type="text"
            placeholder="🔍 Search Task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Due Date Filter */}
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Clear Filter Button */}
        <button
          onClick={() => {
            setSearch("");
            setFilterStatus("All");
            setFilterDate("");
          }}
          className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition"
        >
          Clear
        </button>
      </div>

      {showModel && (
        <div className="fixed inset-0 bg-black/60 flex item-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold text-center mb-">Add new Task</h2>

            <input
              type="text"
              placeholder="Enter the task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModel(false)}
                className="px-4 py-2 bg-gray-300 rounded-b-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleAddTask}
                className="px-4 py-2 bg-amber-800 text-white rounded-lg hover:bg-amber-900"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-duration-300"
          >
            {editId === task._id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <input
                  type="date"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                />
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-3"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={handleUpdate}
                    className="bg-green-500 text-white px-3 py-2 rounded-lg"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setEditId(null);
                      setEditTitle("");
                      setEditDueDate("");
                    }}
                    className="bg-gray-400 text-white px-3 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex item-center gap-3 mb-3">
                  <input
                    type="checkbox"
                    checked={task.status === "Completed"}
                    onChange={() => handleToggle(task._id, task.status)}
                    className="w-5 h-5"
                  />
                  <h3
                    className={`text-xl font-bold ${task.status === "Completed" ? "line-through text-gray-400" : task.status === ""}`}
                  >
                    {task.title}
                  </h3>
                </div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                    task.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : task.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                  }`}
                >
                  {task.status}
                </span>
                <p className="text-sm text-gray-500 mt-2">
                  📅 Due:{" "}
                  {task.dueDate ? task.dueDate.split("T")[0] : "No Due Date"}
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setEditId(task._id);
                      setEditTitle(task.title);
                      setEditStatus(task.status);
                      setEditDueDate(task.dueDate?.split("T")[0] || "");
                    }}
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
