import { useSelector } from "react-redux";
import "../pages/Dashboard.css";

const Dashboard = () => {
  const employees = useSelector(state => state.employees.list);
  const active = employees.filter(e => e.status === "Active").length;

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Active Employees</h3>
          <p>{active}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
