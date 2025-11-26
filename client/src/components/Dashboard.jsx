import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const navigate = useNavigate(); 
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
    if (storedUserId) fetchTasks(storedUserId);
  }, []);

  const fetchTasks = async (uid) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/tasks/${uid}`);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTaskId) {
        const res = await axios.put(
          `http://localhost:5000/api/tasks/${editingTaskId}`,
          { title, description }
        );
        setTasks(
          tasks.map((task) => task._id === editingTaskId ? res.data : task));
        toast.info("Task updated successfully!");  
        setEditingTaskId(null);
      } else {
        const res = await axios.post("http://localhost:5000/api/tasks", {
          title,
          description,
          userId,
        });
        setTasks([...tasks, res.data]);
        toast.success("Task added successfully!");
      }

      setTitle("");
      setDescription("");
    } catch (err) {
      console.error("Error saving task:", err);
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setTitle(task.title);
    setDescription(task.description);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
      toast.error("Task deleted successfully!");
    }
  };
  const handleStatusToggle = async (task) => {
    try {
      const updatedStatus =
        task.status === "completed" ? "pending" : "completed";
      const res = await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
        ...task,
        status: updatedStatus,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  navigate("/"); 
};
  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
        <div className="card shadow-lg p-4 mb-4 border-0 rounded-4" style={{ width: "50%" }}>
          <h2 className="mb-4 fw-bold text-black-50 text-center">TaskFlow Dashboard</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control rounded-3"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)} required/>
            </div>
            <div className="mb-3">
              <textarea
                className="form-control rounded-3"
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}/>
            </div>
            <div className="d-flex gap-2 mt-3">
              <button
                type="submit"
                className="btn btn-primary flex-fill py-2 rounded-3 fw-semibold">
                {editingTaskId ? "Update Task" : "Add Task"}
              </button>
              <button
                className="btn btn-danger flex-fill py-2 rounded-3"
                onClick={handleLogout}>Logout</button>
            </div>            
          </form>
        </div>
      </div>
      <div className="container">
        {tasks.length === 0 ? (
          <p className="text-center mt-2">No tasks yet. Add one!</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id}
              className="card mb-3 p-3 shadow-sm d-flex justify-content-between align-items-center flex-row">
              <div className="d-flex justify-content-between align-items-center w-100">
                <div>
                  <h5>{task.title}</h5>
                  <p>{task.description}</p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        task.status === "completed"
                          ? "text-success"
                          : "text-warning"}>
                      {task.status}
                    </span>
                  </p>
                </div>
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => handleStatusToggle(task)}
                    title="Toggle Status">
                    {task.status === "completed" ? "↩️" : "✅"}
                  </button>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(task)}>
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(task._id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
/>


export default Dashboard;
