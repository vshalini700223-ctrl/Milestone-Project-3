
function TaskList({ tasks, deleteTask, updateStatus }) {
  return (
    <div>
      <h2>All Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id || task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>

            <select
              value={task.status}
              onChange={(e) =>
                updateStatus(task._id || task.id, e.target.value)
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button
              onClick={() => deleteTask(task._id || task.id)}
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
