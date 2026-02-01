import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import TodoItem from "./TodoItem";
import FilterControls from "./FilterControls";

const TodoApp = () => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");

  const addTask = e => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority
    };

    setTasks(prev => [...prev, newTask]);
    setText("");
    setPriority("medium");
  };

  const toggleTask = id => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div>
      <h2>Todo App</h2>

      {/* Task Form */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit">Add</button>
      </form>

      {/* Filters */}
      <FilterControls filter={filter} setFilter={setFilter} />

      {/* Task List */}
      <ul>
        {filteredTasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
