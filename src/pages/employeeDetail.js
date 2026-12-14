import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEmployeeById,
  getDepartments,
  getProjects,
  getWorkons,
} from "../api";
import {
  getFullName,
  getDepartmentName,
  getEmployeeProjectDetails,
  formatSalary,
} from "../utils";

function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let timer;
    const loadDetail = async () => {
      try {
        const [empData, depData, projData, workData] = await Promise.all([
          getEmployeeById(id),
          getDepartments(),
          getProjects(),
          getWorkons(),
        ]);
        setEmployee(empData);
        setDepartments(depData);
        setProjects(projData);
        setWorkons(workData);
      } catch (err) {
        setError("Employee not found. Redirecting to Home Page...");
        timer = setTimeout(() => {
          navigate("/");
        }, 1500);
      } finally {
        setLoading(false);
      }
    };

    loadDetail();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="alert alert-info">Loading information...</div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error || "Employee not found."}</div>
      </div>
    );
  }

  const empProjects = getEmployeeProjectDetails(employee.id, workons, projects);
  const dependents = employee.dependents || [];

  return (
    <div className="container mt-4 mb-5">
      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h4 className="mb-0">
            Employee Profile: {getFullName(employee.empName)}
          </h4>
        </div>
        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-6">
              <p>
                <strong>Employee ID:</strong> {employee.id}
              </p>
              <p>
                <strong>Date of Birth:</strong> {employee.empBirthdate}
              </p>
              <p>
                <strong>Department:</strong>{" "}
                {getDepartmentName(employee.depId, departments)}
              </p>
            </div>
            <div className="col-md-6">
              <p>
                <strong>Gender:</strong> {employee.empGender}
              </p>
              <p>
                <strong>Salary:</strong> {formatSalary(employee.empSalary)}
              </p>
              <p>
                <strong>Supervisor ID:</strong>{" "}
                {employee.supervisorId ?? "None"}
              </p>
            </div>
          </div>

          <h5 className="mt-4">Dependents ({dependents.length})</h5>
          {dependents.length === 0 ? (
            <p className="text-muted">No dependents</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Full Name</th>
                  <th>Date of Birth</th>
                  <th>Relationship</th>
                </tr>
              </thead>
              <tbody>
                {dependents.map((dep, index) => (
                  <tr key={index}>
                    <td>{dep.fullName}</td>
                    <td>{dep.birthDate}</td>
                    <td>{dep.relationship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h5 className="mt-4">Participating Projects</h5>
          {empProjects.length === 0 ? (
            <p className="text-muted">Has not participated in any project</p>
          ) : (
            <ul className="list-group mb-3">
              {empProjects.map((proj) => (
                <li key={proj.proId} className="list-group-item">
                  {proj.proName} — Assigned hours: {proj.workHours} hours
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 text-end">
            <button className="btn btn-secondary" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;
