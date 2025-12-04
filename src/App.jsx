import { useEffect, useState } from "react";
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "./api";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleAdd = async (data) => {
    await addEmployee(data);
    loadEmployees();
  };

  const handleUpdate = async (data) => {
    await updateEmployee(editing.id, data);
    setEditing(null);
    loadEmployees();
  };

  const handleDelete = async (id) => {
    if (confirm("Delete employee?")) {
      await deleteEmployee(id);
      loadEmployees();
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h1>Employee Directory</h1>

      <EmployeeForm
        onSubmit={editing ? handleUpdate : handleAdd}
        editable={editing}
      />

      <br />

      <EmployeeTable
        employees={employees}
        onEdit={(emp) => setEditing(emp)}
        onDelete={handleDelete}
      />
    </div>
  );
}
