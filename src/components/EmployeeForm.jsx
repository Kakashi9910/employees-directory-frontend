import { useState, useEffect } from "react";

export default function EmployeeForm({ onSubmit, editable }) {
  const [form, setForm] = useState({
    name: "",
    department: "",
    role: "",
    contact: "",
    age: "",
    joining_date: "",
  });

  useEffect(() => {
    if (editable) setForm(editable);
  }, [editable]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.department || !form.role) {
      alert("All fields are required!");
      return;
    }
    onSubmit(form);
    setForm({ name: "", department: "", role: "", contact: "", age: "", joining_date: "" });
  };

  return (
    <div className="card">
      <h3>{editable ? "Edit Employee" : "Add Employee"}</h3>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
      <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
      <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} />
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
      <input name="joining_date" type="date" value={form.joining_date} onChange={handleChange} />

      <button onClick={handleSubmit}>
        {editable ? "Update" : "Add"}
      </button>
    </div>
  );
}
