import axios from "axios";

const API_BASE = "http://localhost:9999";

export const getEmployees = async () => {
  const res = await axios.get(`${API_BASE}/employees`);
  return res.data;
};

export const getEmployeeById = async (id) => {
  const res = await axios.get(`${API_BASE}/employees/${id}`);
  return res.data;
};

export const createEmployee = async (employee) => {
  const res = await axios.post(`${API_BASE}/employees`, employee);
  return res.data;
};

export const deleteEmployee = async (id) => {
  const res = await axios.delete(`${API_BASE}/employees/${id}`);
  return res.data;
};

export const getDepartments = async () => {
  const res = await axios.get(`${API_BASE}/departments`);
  return res.data;
};

export const getProjects = async () => {
  const res = await axios.get(`${API_BASE}/projects`);
  return res.data;
};

export const getWorkons = async () => {
  const res = await axios.get(`${API_BASE}/workons`);
  return res.data;
};
