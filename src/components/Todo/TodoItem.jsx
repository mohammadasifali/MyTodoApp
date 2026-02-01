const TodoItem = ({ task, toggleTask }) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginLeft: "8px"
        }}
      >
        {task.text} ({task.priority})
      </span>
    </li>
  );
};

export default TodoItem;
