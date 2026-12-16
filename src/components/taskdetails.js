
function TaskDetails({ task }) {
  if (!task) {
    return <h2>No task selected</h2>;
  }

  return (
    <div>
      <h1>Task Details</h1>

      <h3>Task Title: {task.title}</h3>

      <p>Description: {task.description}</p>

      <p>Priority: {task.priority}</p>

      <p>Status: {task.status}</p>

      <p>Created At: {task.createdAt || "Not available"}</p>

      <p>Due Date: {task.dueDate || "Not available"}</p>
    </div>
  );
}

export default TaskDetails;
