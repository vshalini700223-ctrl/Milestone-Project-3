
import { useNavigate } from "react-router-dom";

function TaskDashboard({ tasks, deleteTask }) {
  const navigate = useNavigate();

  const showAddTask = () => {
    navigate("/addtask");
  };

  // Make sure tasks is an array
  const taskList = Array.isArray(tasks)
    ? tasks
    : Array.isArray(tasks?.data)
    ? tasks.data
    : [];

  return (
    <div>
      <h1>Task Manager App</h1>
      <h2>Task Dashboard</h2>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {taskList.map((task) => (
            <tr key={task._id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.priority}</td>
              <td>{task.status}</td>
              <td>
                <button onClick={() => deleteTask(task.taskId)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="my-button" onClick={showAddTask}>
        Add Task
      </button>
    </div>
  );
}

export default TaskDashboard;
