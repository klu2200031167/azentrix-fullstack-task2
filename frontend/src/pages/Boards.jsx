import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Boards.css";

function Boards() {
  const navigate = useNavigate();

  const [boards, setBoards] = useState([]);
  const [boardName, setBoardName] = useState("");

  // Fetch Boards
  const fetchBoards = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/boards"
      );

      setBoards(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.log(error);
      setBoards([]);
    }
  };

  // Load Boards
 useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  axios
    .get("http://localhost:5000/api/boards")
    .then((response) => {
      setBoards(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    })
    .catch((error) => {
      console.log(error);
      setBoards([]);
    });

}, [navigate]);
  // Create Board
  const createBoard = async () => {
    if (!boardName.trim()) {
      alert("Enter Board Name");
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user"));

await axios.post(
  "http://localhost:5000/api/boards",
  {
    name: boardName,
    created_by: user.id,
  }
);

      setBoardName("");

      await fetchBoards();

      alert("Board Created Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to create board");
    }
  };

  // Open Board
  const openBoard = (boardId) => {
    console.log("Opening Board:", boardId);

    navigate(`/dashboard/${boardId}`);
  };

  // Delete Board
  const deleteBoard = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this board?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/boards/${id}`
      );

      alert("Board Deleted Successfully");

      await fetchBoards();
    } catch (error) {
      console.log(error);
      alert("Failed To Delete Board");
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };
  const user = JSON.parse(localStorage.getItem("user"));

console.log("CURRENT USER =", user);

  return (
    <div className="boards-container">

      <div className="boards-header">
        <h1 className="boards-title">
          📋 My Boards
        </h1>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="create-board">
        <input
          type="text"
          placeholder="Enter Board Name"
          value={boardName}
          onChange={(e) =>
            setBoardName(e.target.value)
          }
        />

        <button onClick={createBoard}>
          Create Board
        </button>
      </div>

      <div className="board-grid">
        {boards.length > 0 ? (
          boards.map((board) => (
            <div
              key={board.id}
              className="board-card"
            >
              <h3
                style={{ cursor: "pointer" }}
                onClick={() =>
                  openBoard(board.id)
                }
              >
                {board.name}
              </h3>

              <p>Board ID: {board.id}</p>

              <p>Created By: {board.creator_name}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteBoard(board.id);
                }}
              >
                Delete Board
              </button>
            </div>
          ))
        ) : (
          <h3>No Boards Available</h3>
        )}
      </div>

    </div>
  );
}

export default Boards;