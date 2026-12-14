import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteEmployee, getDepartments, getEmployees, getProjects, getWorkons
} from "../api";
import {
  departmentName, employeeProjectSummary, employeeTotalHours, formatSalary, fullName
} from "../utils";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [employeeData, departmentData, projectData, workonData] = await Promise.all([
        getEmployees(), getDepartments(), getProjects(), getWorkons()
      ]);
      setEmployees(employeeData);
      setDepartments(departmentData);
      setProjects(projectData);
      setWorkons(workonData);
      setError("");
    } catch {
      setError("Cannot load data. Please start json-server on port 9999.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const filteredEmployees = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return employees
      .filter((employee) => {
        const first = employee.empName?.firstName || "";
        const last = employee.empName?.lastName || "";
        const matchesSearch = `${first} ${last}`.toLowerCase().includes(keyword)
          || first.toLowerCase().includes(keyword)
          || last.toLowerCase().includes(keyword);
        const matchesDepartment = selectedDepartments.length === 0
          || selectedDepartments.includes(String(employee.depId));
        return matchesSearch && matchesDepartment;
      })
      .sort((a, b) => Number(b.empSalary || 0) - Number(a.empSalary || 0));
  }, [employees, search, selectedDepartments]);

  const toggleDepartment = (id) => {
    setSelectedDepartments((current) =>
      current.includes(String(id))
        ? current.filter((depId) => depId !== String(id))
        : [...current, String(id)]
    );
  };

  const handleDelete = async (employee) => {
    if (!window.confirm(`Delete employee ${fullName(employee)}?`)) return;
    try {
      await deleteEmployee(employee.id);
      setEmployees((current) => current.filter((item) => String(item.id) !== String(employee.id)));
    } catch {
      window.alert("Delete failed. Please try again.");
    }
  };

  if (loading) return <p>Loading information...</p>;

  return (
    <div className="directory-layout">
      <aside className="sidebar">
        <h3>Departments Filter</h3>
        {departments.map((department) => (
          <label className="checkbox-row" key={department.id}>
            <input
              type="checkbox"
              checked={selectedDepartments.includes(String(department.id))}
              onChange={() => toggleDepartment(department.id)}
            />
            {department.depName}
          </label>
        ))}
        <button className="button secondary full-width" onClick={() => setSelectedDepartments([])}>
          Reset Filter
        </button>
      </aside>

      <section className="directory">
        <div className="section-heading">
          <h1>Employee Directory</h1>
        </div>
        {error && <p className="error-message">{error}</p>}
        <input
          className="search-input"
          type="text"
          placeholder="Search by Employee Name (e.g. An, Tran)..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Full Name</th><th>Salary</th><th>Department</th>
                <th>Dependents</th><th>Participating Projects (Total Hours)</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{fullName(employee)}</td>
                  <td>{formatSalary(employee.empSalary)}</td>
                  <td>{departmentName(employee, departments)}</td>
                  <td className="center">{employee.dependents?.length || 0}</td>
                  <td>
                    <div>{employeeProjectSummary(employee.id, workons, projects)}</div>
                    <small>Total: {employeeTotalHours(employee.id, workons)} hours</small>
                  </td>
                  <td className="actions">
                    <Link className="button small" to={`/employee/detail/${employee.id}`}>Detail</Link>
                    <Link className="button small secondary" to={`/employee/edit/${employee.id}`}>Edit</Link>
                    <button className="button small danger" onClick={() => handleDelete(employee)}>Delete</button>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr><td colSpan="7" className="empty">No employees found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}