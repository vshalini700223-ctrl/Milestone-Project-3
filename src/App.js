
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

import TaskDashboard from './components/taskdashboard';
import AddTask from './components/addtask';

import {
  checkStatus,
  addTaskToDB,
  fetchAllTasks
} from './service/apiService';

// Extract the actual array from the API response
const getTaskArray = (response) => {
  const result = response?.data ?? response;

  if (Array.isArray(result)) {
    return result;
  }

  if (Array.isArray(result?.data)) {
    return result.data;
  }

  return [];
};

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    doCheckServerStatus();
    doLoadTasks();
  }, []);

  // Check Backend
  const doCheckServerStatus = async () => {
    try {
      const result = await checkStatus();
      console.log(result.data);
    } catch (error) {
      console.log("Server Error:", error);
    }
  };

  // Fetch Tasks
  const doLoadTasks = async () => {
    try {
      const response = await fetchAllTasks();

      const taskArray = getTaskArray(response);

      console.log("Fetched Tasks:", taskArray);

      setTasks(taskArray);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // Add Task
  const addTask = async (newTask) => {
    try {
      const response = await addTaskToDB(newTask);

      console.log("Added Task:", response.data);

      const savedTask = response.data?.data;

      if (savedTask) {
        setTasks((previousTasks) => [
          ...getTaskArray(previousTasks),
          savedTask
        ]);
      } else {
        await doLoadTasks();
      }

    } catch (error) {
      console.log("Add Task Error:", error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/tasks/${id}`);

      setTasks((previousTasks) =>
        getTaskArray(previousTasks).filter(
          (task) => Number(task.taskId) !== Number(id)
        )
      );

      console.log("Task deleted successfully");

    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <TaskDashboard
                tasks={tasks}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="/addtask"
            element={<AddTask addTask={addTask} />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
