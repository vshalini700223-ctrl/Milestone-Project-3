import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { addTaskToDB } from "../service/apiService";

function AddTask({ addTask }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [dueDate, setDueDate] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        const newTask= {
            taskId: Date.now(),
            title,
            description,
            status,
            priority,
            dueDate
        };

        try {
            const response = await addTaskToDB(newTask);

            console.log("Task saved:", response.data);

            // Update the React task list if the parent callback exists
            if (addTask) {
                addTask(newTask);
            }

            alert("Task added successfully!");
            navigate("/");
        } catch (error) {
            console.error("Error adding task:", error);
            alert(error.response?.data?.error || "Task could not be saved!");
        }
    };

    return (
        <div>
            <h1>Task Manager App</h1>
            <h2>Add Task</h2>

            <form className="basic-form" onSubmit={handleSubmit}>
                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <br />

                <label>Task Description</label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                />

                <br />

                <label>Task Status</label>
                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                </select>

                <br />

                <label>Task Priority</label>
                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                    required
                >
                    <option value="">Select Priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br />

                <label>Task Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    required
                />

                <br />

                <button type="submit">Add Task</button>
            </form>
        </div>
    );
}

export default AddTask;