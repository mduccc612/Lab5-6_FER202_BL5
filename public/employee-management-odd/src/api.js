import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:9999" });

export const getEmployees = () => api.get("/employees").then((res) => res.data);
export const getDepartments = () => api.get("/departments").then((res) => res.data);
export const getProjects = () => api.get("/projects").then((res) => res.data);
export const getWorkons = () => api.get("/workons").then((res) => res.data);
export const getEmployee = (id) => api.get(`/employees/${id}`).then((res) => res.data);
export const updateEmployee = (id, employee) => api.put(`/employees/${id}`, employee);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);
