
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Task Manager</h2>

      <div>
        <Link to="/">Dashboard</Link>
        {" | "}
        <Link to="/addtask">Add Task</Link>
      </div>
    </nav>
  );
}

export default Navbar;
