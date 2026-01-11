import { useDispatch, useSelector } from "react-redux";
import { addEmployee, updateEmployee, deleteEmployee } from "../features/employees/employeeSlice";
import { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

const Employees = () => {
  const employees = useSelector(state => state.employees.list);
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(null);

  const submitEmployee = (emp) => {
    if (selected) {
      dispatch(updateEmployee({ ...emp, id: selected.id }));
      setSelected(null);
    } else {
      dispatch(addEmployee({ ...emp, id: Date.now() }));
    }
  };

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeForm onSubmit={submitEmployee} selected={selected} />
      <EmployeeTable
        employees={employees}
        onEdit={setSelected}
        onDelete={(id) => dispatch(deleteEmployee(id))}
      />
    </div>
  );
};

export default Employees;
