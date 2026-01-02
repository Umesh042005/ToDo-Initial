import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://todo-initial.onrender.com/api/todos";

function App() {
  // State for input field
  const [title, setTitle] = useState("");

  // State for all todos
  const [todos, setTodos] = useState([]);

  // State to manage current filter
  const [filter, setFilter] = useState("all"); // all | pending | completed

  // Fetch todos once when component loads
  useEffect(() => {
    loadTodos();
  }, []);

  // Get all todos from backend
const loadTodos = async () => {
  try {
    const response = await axios.get(API_URL);
    setTodos(Array.isArray(response.data) ? response.data : []);
  } catch (error) {
    console.error("Failed to fetch todos", error);
    setTodos([]);
  }
};


  // Add a new todo
  const addTodo = async () => {
    if (!title.trim()) return;

    try {
      const response = await axios.post(API_URL, { title });
      setTodos([...todos, response.data]);
      setTitle("");
    } catch (error) {
      console.error("Failed to add todo", error);
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Failed to delete todo", error);
    }
  };

  // Update todo status (pending / completed)
  const updateTodoStatus = async (todo, completedStatus) => {
    try {
      const response = await axios.put(`${API_URL}/${todo._id}`, {
        completed: completedStatus,
      });

      setTodos(
        todos.map((item) =>
          item._id === todo._id ? response.data : item
        )
      );
    } catch (error) {
      console.error("Failed to update todo", error);
    }
  };

  // Filter todos based on selected tab
const visibleTodos = Array.isArray(todos)
  ? todos.filter((todo) => {
      if (filter === "pending") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    })
  : [];


  return (
    <div className="container">
      <h2>Your ToDo</h2>

      {/* Add Todo Section */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn-add" onClick={addTodo}>
          Add
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="tabs">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All Tasks
        </button>

        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Todo List */}
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo._id}>
            <span>{todo.title}</span>

            <div style={{ display: "flex", gap: "6px" }}>
              {/* All Tasks */}
              {filter === "all" && (
                <>
                  <button
                    className="btn-complete"
                    onClick={() =>
                      updateTodoStatus(todo, !todo.completed)
                    }
                  >
                    {todo.completed ? "Pending" : "Complete"}
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => deleteTodo(todo._id)}
                  >
                    Delete
                  </button>
                </>
              )}

              {/* Pending Tasks */}
              {filter === "pending" && (
                <>
                  <button
                    className="btn-complete"
                    onClick={() =>
                      updateTodoStatus(todo, true)
                    }
                  >
                    Complete
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => deleteTodo(todo._id)}
                  >
                    Delete
                  </button>
                </>
              )}

              {/* Completed Tasks */}
              {filter === "completed" && (
                <button
                  className="btn-delete"
                  onClick={() => deleteTodo(todo._id)}
                >
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
