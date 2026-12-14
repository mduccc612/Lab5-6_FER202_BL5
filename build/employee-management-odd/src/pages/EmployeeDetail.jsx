import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getDepartments, getEmployee, getProjects, getWorkons } from "../api";
import {
  departmentName, employeeProjectSummary, employeeTotalHours, formatDate, formatSalary, fullName
} from "../utils";

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [employeeData, departmentData, projectData, workonData] = await Promise.all([
          getEmployee(id), getDepartments(), getProjects(), getWorkons()
        ]);
        setEmployee(employeeData);
        setDepartments(departmentData);
        setProjects(projectData);
        setWorkons(workonData);
      } catch {
        setError("Invalid employee ID. Returning to Home Page...");
        window.setTimeout(() => navigate("/"), 1800);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  if (loading) return <p>Loading information...</p>;
  if (error || !employee) return <p className="error-message">{error || "Employee not found."}</p>;

  const dependents = employee.dependents || [];
  return (
    <section className="detail-card">
      <h1>Employee Profile: {fullName(employee)}</h1>
      <div className="details-grid">
        <div><strong>Employee ID</strong><span>{employee.id}</span></div>
        <div><strong>Gender</strong><span>{employee.empGender || "N/A"}</span></div>
        <div><strong>Date of Birth</strong><span>{formatDate(employee.empBirthdate) || "N/A"}</span></div>
        <div><strong>Salary</strong><span>{formatSalary(employee.empSalary)}</span></div>
        <div><strong>Department</strong><span>{departmentName(employee, departments)}</span></div>
        <div><strong>Number of Dependents</strong><span>{dependents.length}</span></div>
      </div>

      <h2>Dependents ({dependents.length})</h2>
      {dependents.length === 0 ? <p>No dependents</p> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Full Name</th><th>Date of Birth</th><th>Relationship</th></tr></thead>
            <tbody>{dependents.map((dependent, index) => (
              <tr key={`${dependent.fullName}-${index}`}>
                <td>{dependent.fullName}</td><td>{formatDate(dependent.birthDate)}</td>
                <td>{dependent.relationship}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      <h2>Participating Projects</h2>
      <p>{employeeProjectSummary(employee.id, workons, projects)}</p>
      <p><strong>Total working hours:</strong> {employeeTotalHours(employee.id, workons)} hours</p>
      <div className="button-row">
        <Link className="button" to={`/employee/edit/${employee.id}`}>Edit Employee</Link>
        <button className="button secondary" onClick={() => navigate("/")}>Back</button>
      </div>
    </section>
  );
}