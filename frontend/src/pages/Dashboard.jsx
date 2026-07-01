import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Dashboard.css";
import { useParams } from "react-router-dom";


function Dashboard() {
  const navigate = useNavigate();

  const params = useParams();

  console.log("PARAMS =", params);

  const boardId = params.boardId;

  console.log("Dashboard Board ID =", boardId);

const [tasks, setTasks] = useState([]);
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [dueDate, setDueDate] = useState("");
const [priority, setPriority] = useState("Medium");
const [editId, setEditId] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [members, setMembers] = useState([]);
const [assignee, setAssignee] = useState("");

  console.log("Current URL Board ID =", boardId);

  // Fetch Tasks
const fetchTasks = async () => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/tasks/board/${boardId}`
    );

    console.log("Frontend Tasks:", response.data);

    setTasks(
      Array.isArray(response.data)
        ? response.data
        : []
    );
  } catch (error) {
    console.log(error);
    setTasks([]);
  }
};
 // Load Tasks
useEffect(() => {
  const loadData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      // Tasks
      const tasksResponse = await axios.get(
        `http://localhost:5000/api/tasks/board/${boardId}`
      );

      setTasks(
        Array.isArray(tasksResponse.data)
          ? tasksResponse.data
          : []
      );

      // Members
      const memberResponse = await axios.get(
  `http://localhost:5000/api/boards/${boardId}/members`
);

setMembers(memberResponse.data);

    } catch (error) {
      console.log(error);
    }
  };

  if (boardId) {
    loadData();
  }
}, [boardId, navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged Out Successfully");
    navigate("/login");
  };

  // Edit Task
 const handleEdit = (task) => {
setEditId(task.id);
setTitle(task.title || "");
setDescription(task.description || "");
setDueDate(task.due_date || "");
setPriority(task.priority || "Medium");
};


  // Add / Update Task
  const saveTask = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/tasks/${editId}`,
          {
            title,
            description,
            due_date: dueDate,
            priority,
            assignee,
          }
        );

        alert("Task Updated Successfully");
      } else {
        console.log("Saving Task For Board =", boardId);



const taskData = {
  title,
  description,
  assignee: assignee || null,
  dueDate,
  priority,
  status: "To Do",
  board_id: Number(boardId),
};
console.log(taskData);

await axios.post(
  "http://localhost:5000/api/tasks",
  taskData
);

alert("Task Added Successfully");
      }

     setTitle("");
setDescription("");
setDueDate("");
setPriority("Medium");
setAssignee("");
setEditId(null);

      await fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`
      );

      alert("Task Deleted Successfully");

      await fetchTasks();
    } catch (error) {
  console.log(error);

  if (error.response) {
    console.log(error.response.data);
    alert(error.response.data.error);
  } else {
    alert("Operation Failed");
  }
}
  };

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${id}/status`,
        {
          status,
        }
      );

      await fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

 // Filtered Tasks
const filteredTasks = tasks.filter(
  (task) =>
    task.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.priority?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(task.assignee).includes(searchTerm)
);

// Statistics
const totalTasks = filteredTasks.length;

const todoTasks = filteredTasks.filter(
  (task) => task.status === "To Do"
).length;

const progressTasks = filteredTasks.filter(
  (task) => task.status === "In Progress"
).length;

const doneTasks = filteredTasks.filter(
  (task) => task.status === "Done"
).length;
return (
  <div>
    <nav className="navbar">
      <h2>Task Manager</h2>

  <div style={{ display: "flex", gap: "10px" }}>
    <button
      type="button"
      onClick={() => navigate("/boards")}
    >
      Boards
    </button>

    <button
      type="button"
      onClick={handleLogout}
    >
      Logout
    </button>
  </div>
</nav>
<div className="members-section">
  <h3>Board Members</h3>

  {members.length === 0 ? (
    <p>No Members Added</p>
  ) : (
    members.map((member) => (
      <div key={member.id} className="member-card">
        <strong>{member.name}</strong>
        <br />
        {member.email}
      </div>
    ))
  )}
</div>
<div className="board">
  <div style={{ margin: "20px 0" }}>
  <input
    type="text"
    placeholder="Search Tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
</div>

<div className="stats-container">

  <div className="stat-card">
    <h3>Total Tasks</h3>
    <p>{totalTasks}</p>
  </div>

  <div className="stat-card">
    <h3>To Do</h3>
    <p>{todoTasks}</p>
  </div>

  <div className="stat-card">
    <h3>In Progress</h3>
    <p>{progressTasks}</p>
  </div>

  <div className="stat-card">
    <h3>Done</h3>
    <p>{doneTasks}</p>
  </div>

</div>

<div className="task-form">
  <select
  value={assignee}
  onChange={(e) => setAssignee(e.target.value)}
>
  <option value="">Assign Member</option>

  {members.map((member) => (
    <option
      key={member.id}
      value={member.id}
    >
      {member.name}
    </option>
  ))}
</select>

  <input
    type="text"
    placeholder="Task Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <input
    type="text"
    placeholder="Task Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <input
    type="date"
    value={dueDate}
    onChange={(e) => setDueDate(e.target.value)}
  />

  <select
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
  >
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>

  <button
    type="button"
    onClick={saveTask}
  >
    {editId ? "Update Task" : "Add Task"}
  </button>

</div>

<div className="board">

  <div className="column">
    <h2>To Do</h2>

    {filteredTasks
      .filter((task) => task.status === "To Do")
      .map((task) => (
        <div key={task.id} className="card">

          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>
  👤 {
    members.find(
      (m) => Number(m.id) === Number(task.assignee)
    )?.name || "Unassigned"
  }
</p>
          <p
  style={{
    color:
      task.priority === "High"
        ? "red"
        : task.priority === "Medium"
        ? "orange"
        : "green",
    fontWeight: "bold",
  }}
>
  ⚡ {task.priority}
</p>
          {task.due_date &&
  new Date(task.due_date) < new Date() &&
  task.status !== "Done" && (
    <p
      style={{
        color: "red",
        fontWeight: "bold",
      }}
    >
      ⚠ Overdue
    </p>
)}

          <div className="card-buttons">

            <button
              className="edit-btn"
              onClick={() => handleEdit(task)}
            >
              Edit
            </button>

            <button
              className="move-btn"
              onClick={() =>
                updateStatus(
                  task.id,
                  "In Progress"
                )
              }
            >
              Move →
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteTask(task.id)
              }
            >
              Delete
            </button>

          </div>
        </div>
      ))}
  </div>

  {/* IN PROGRESS */}
<div className="column">
  <h2>In Progress</h2>

  {filteredTasks
    .filter((task) => task.status === "In Progress")
    .map((task) => (
      <div key={task.id} className="card">

        <h3>{task.title}</h3>
        <p>{task.description}</p>

        <p>
  👤 {
    members.find(
      (m) => Number(m.id) === Number(task.assignee)
    )?.name || "Unassigned"
  }
</p>

        <p
          style={{
            color:
              task.priority === "High"
                ? "red"
                : task.priority === "Medium"
                ? "orange"
                : "green",
            fontWeight: "bold",
          }}
        >
          ⚡ {task.priority}
        </p>

        {task.due_date && (
          <p>📅 {task.due_date}</p>
        )}

        <button
          className="move-btn"
          onClick={() =>
            updateStatus(task.id, "Done")
          }
        >
          Move To Done
        </button>

      </div>
    ))}
</div>


{/* DONE */}
<div className="column">
  <h2>Done</h2>

  {filteredTasks
    .filter((task) => task.status === "Done")
    .map((task) => (
      <div key={task.id} className="card">

        <h3>{task.title}</h3>
        <p>{task.description}</p>

        <p>
  👤 {
    members.find(
      (m) => Number(m.id) === Number(task.assignee)
    )?.name || "Unassigned"
  }
</p>

        <p
          style={{
            color:
              task.priority === "High"
                ? "red"
                : task.priority === "Medium"
                ? "orange"
                : "green",
            fontWeight: "bold",
          }}
        >
          ⚡ {task.priority}
        </p>

        <p>📅 {task.due_date}</p>

        <p
          style={{
            color: "green",
            fontWeight: "bold",
          }}
        >
          ✅ Completed
        </p>

           </div>
    ))}
  </div> {/* Done Column */}

</div> {/* board */}

</div>
);
}

export default Dashboard;