
// 1. Initialise Express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5001;

// 2. Middleware
app.use(express.json());

const corsOption = {
    origin: ["http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
};

app.use(cors(corsOption));

// 3. Connect MongoDB
mongoose.connect("mongodb+srv://vshalini700223_db_user:Kqg495C4Uk1S1dlq@cluster0.boki835.mongodb.net/taskmanager")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log("MongoDB Connection Error:", err));


// ========================================
// 4. CATEGORY SCHEMA
// ========================================

const categorySchema = new mongoose.Schema({
    categoryId: Number,
    name: String,
    description: String
});

const Category = mongoose.model(
    "Category",
    categorySchema,
    "categorie"
);


// ========================================
// 5. USER SCHEMA
// ========================================

const userSchema = new mongoose.Schema({
    userId: Number,
    name: String,
    email: String,
    role: String
});

const User = mongoose.model(
    "User",
    userSchema,
    "user"
);


// ========================================
// 6. TASK SCHEMA
// ========================================

const taskSchema = new mongoose.Schema({
    taskId: Number,

    title: {
        type: String,
        required: true
    },

    description: String,
    userId: Number,
    categoryId: Number,

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    dueDate: Date

}, { timestamps: true });

const Task = mongoose.model(
    "Task",
    taskSchema,
    "task"
);


// ========================================
// 7. HEALTH CHECK
// ========================================

app.get("/", (req, res) => {
    res.send("Task Management System is running successfully.");
});


// ========================================
// CATEGORY API
// ========================================

// 8. Add Category
app.post("/categories", async (req, res) => {
    try {
        const category = new Category(req.body);
        const result = await category.save();

        res.status(201).json({
            message: "Category saved successfully",
            data: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 9. Fetch All Categories
app.get("/categories", async (req, res) => {
    try {
        const output = await Category.find();
        res.status(200).json(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 10. Fetch Category by ID
app.get("/categories/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        const category = await Category.findOne({
            categoryId: idd
        });

        if (!category) {
            return res.status(404).json({
                error: "Category not found"
            });
        }

        res.status(200).json(category);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 11. Delete Category
app.delete("/categories/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        const result = await Category.findOneAndDelete({
            categoryId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ========================================
// USER API
// ========================================

// 12. Add User
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        const result = await user.save();

        res.status(201).json({
            message: "User saved successfully",
            data: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 13. Fetch All Users
app.get("/users", async (req, res) => {
    try {
        const output = await User.find();
        res.status(200).json(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 14. Fetch User by ID
app.get("/users/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        const user = await User.findOne({
            userId: idd
        });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 15. Delete User
app.delete("/users/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        const result = await User.findOneAndDelete({
            userId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ========================================
// TASK API
// ========================================

// 16. Add Task
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task(req.body);
        const result = await task.save();

        res.status(201).json({
            success: true,
            message: "Task saved successfully",
            data: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 17. Fetch All Tasks + Filter + Search + Sort
app.get("/tasks", async (req, res) => {
    try {
        const { status, priority, search, sort } = req.query;

        let filter = {};

        // Filter by Status
        if (status) {
            filter.status = status;
        }

        // Filter by Priority
        if (priority) {
            filter.priority = priority;
        }

        // Search by Title and Description
        if (search) {
            filter.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        let query = Task.find(filter);

        // Sort Latest and Oldest
        if (sort === "latest") {
            query = query.sort({ createdAt: -1 });
        }
        else if (sort === "oldest") {
            query = query.sort({ createdAt: 1 });
        }

        const output = await query;

        res.status(200).json({
            success: true,
            count: output.length,
            data: output
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 18. Task Statistics
app.get("/tasks/stats", async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments();

        const pending = await Task.countDocuments({
            status: "Pending"
        });

        const inProgress = await Task.countDocuments({
            status: "In Progress"
        });

        const completed = await Task.countDocuments({
            status: "Completed"
        });

        const highPriority = await Task.countDocuments({
            priority: "High"
        });

        const mediumPriority = await Task.countDocuments({
            priority: "Medium"
        });

        const lowPriority = await Task.countDocuments({
            priority: "Low"
        });

        res.status(200).json({
            success: true,
            data: {
                totalTasks,
                pending,
                inProgress,
                completed,
                highPriority,
                mediumPriority,
                lowPriority
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 19. Fetch Task by ID
app.get("/tasks/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        if (!Number.isInteger(idd)) {
            return res.status(400).json({
                error: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            taskId: idd
        });

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 20. Update Task using PATCH
app.patch("/tasks/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        if (!Number.isInteger(idd)) {
            return res.status(400).json({
                error: "Invalid task ID"
            });
        }

        // Prevent taskId modification
        const { taskId, ...updates } = req.body;

        const updatedTask = await Task.findOneAndUpdate(
            { taskId: idd },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 21. Delete Task
app.delete("/tasks/:id", async (req, res) => {
    try {
        const idd = Number(req.params.id);

        if (!Number.isInteger(idd)) {
            return res.status(400).json({
                error: "Invalid task ID"
            });
        }

        const result = await Task.findOneAndDelete({
            taskId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
