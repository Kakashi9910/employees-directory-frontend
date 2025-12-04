import axios from "axios";

const API = axios.create({
  baseURL: "https://employees-directory-backend.onrender.com/api", // ← change if needed
});

// API calls
export const getEmployees = () => API.get("/employees");
export const addEmployee = (data) => API.post("/employees", data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
