import { useState, useEffect } from "react";
import "../components/EmployeeForm.css";

const EmployeeForm = ({ onSubmit, selected }) => {
  const [emp, setEmp] = useState({
    name: "",
    email: "",
    role: "",
    status: "Active",
  });

  useEffect(() => {
    if (selected) setEmp(selected);
  }, [selected]);

  const submitHandler = (e) => {
    e.preventDefault();
    onSubmit(emp);
    setEmp({ name: "", email: "", role: "", status: "Active" });
  };

  return (
    <form className="employee-form" onSubmit={submitHandler}>
      <input
        placeholder="Name"
        value={emp.name}
        onChange={(e) => setEmp({ ...emp, name: e.target.value })}
        required
      />
      <input
        placeholder="Email"
        value={emp.email}
        onChange={(e) => setEmp({ ...emp, email: e.target.value })}
        required
      />
      <input
        placeholder="Role"
        value={emp.role}
        onChange={(e) => setEmp({ ...emp, role: e.target.value })}
        required
      />
      <select
        value={emp.status}
        onChange={(e) => setEmp({ ...emp, status: e.target.value })}
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <button type="submit">
        {selected ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
};

export default EmployeeForm;
