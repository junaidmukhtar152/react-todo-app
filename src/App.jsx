import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([]);

  // ADD TASK
  function addTask() {
    if (task.trim() === "") {
      return;
    }

    setTodos([
      ...todos,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  }

  // DELETE TASK
  function deleteTask(indexToDelete) {
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);

    setTodos(updatedTodos);
  }

  // COMPLETE TASK
  function toggleComplete(indexToToggle) {
    const updatedTodos = todos.map((todo, index) => {
      if (index === indexToToggle) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  }

  return (
    <div className="container">
      <h1 className="title">Todo App</h1>

      <input
        type="text"
        className="input"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button className="add-btn" onClick={addTask}>
        Add Task
      </button>

      <div className="todos-container">
        {todos.map((todo, index) => (
          <div className="todo" key={index}>
            <h2 className={todo.completed ? "completed" : ""}>{todo.text}</h2>

            <div>
              <button
                className="complete-btn"
                onClick={() => toggleComplete(index)}
              >
                Complete
              </button>

              <button className="delete-btn" onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
