import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEmployee, getDepartments } from "../api";

function EmployeeCreate() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [empSalary, setEmpSalary] = useState("");
  const [empGender, setEmpGender] = useState("Male");
  const [empBirthdate, setEmpBirthdate] = useState("");
  const [depId, setDepId] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const data = await getDepartments();
        setDepartments(data);
      } catch (error) {
        console.error("Error loading departments:", error);
      }
    };
    loadDepartments();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!lastName.trim()) {
      newErrors.lastName = "Last Name is required.";
    }
    if (!firstName.trim()) {
      newErrors.firstName = "First Name is required.";
    }
    if (!empSalary || Number(empSalary) <= 0) {
      newErrors.empSalary = "Salary must be a positive number greater than 0.";
    }
    if (!depId) {
      newErrors.depId = "Please select a department.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newEmployee = {
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      },
      empSalary: Number(empSalary),
      empGender,
      empBirthdate,
      depId: Number(depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      await createEmployee(newEmployee);
      alert("Employee created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error creating employee:", error);
      alert("Failed to create employee.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h4 className="mb-0 text-center">Create New Employee</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                className="form-control"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              {errors.lastName && (
                <div className="text-danger small mt-1">{errors.lastName}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">First Name</label>
              <input
                type="text"
                className="form-control"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              {errors.firstName && (
                <div className="text-danger small mt-1">{errors.firstName}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Salary (VNĐ)</label>
              <input
                type="number"
                className="form-control"
                value={empSalary}
                onChange={(e) => setEmpSalary(e.target.value)}
              />
              {errors.empSalary && (
                <div className="text-danger small mt-1">{errors.empSalary}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                value={empGender}
                onChange={(e) => setEmpGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Birthdate</label>
              <input
                type="date"
                className="form-control"
                value={empBirthdate}
                onChange={(e) => setEmpBirthdate(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Department</label>
              <select
                className="form-select"
                value={depId}
                onChange={(e) => setDepId(e.target.value)}
              >
                <option value="">-- Select Department --</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.depName}
                  </option>
                ))}
              </select>
              {errors.depId && (
                <div className="text-danger small mt-1">{errors.depId}</div>
              )}
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button type="submit" className="btn btn-primary">
                Save
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCreate;
