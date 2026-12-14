import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDepartments, getEmployee, updateEmployee } from "../api";

export default function EmployeeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    firstName: "", lastName: "", salary: "", department: "", gender: "", birthdate: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [employee, departmentData] = await Promise.all([getEmployee(id), getDepartments()]);
        setDepartments(departmentData);
        setForm({
          firstName: employee.empName?.firstName || "",
          lastName: employee.empName?.lastName || "",
          salary: String(employee.empSalary ?? ""),
          department: String(employee.depId ?? ""),
          gender: employee.empGender || "Male",
          birthdate: employee.empBirthdate || ""
        });
      } catch {
        window.alert("Employee not found.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const change = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.firstName.trim()) next.firstName = "First Name is required.";
    if (!form.lastName.trim()) next.lastName = "Last Name is required.";
    if (form.salary === "" || Number(form.salary) <= 0 || !Number.isFinite(Number(form.salary))) {
      next.salary = "Salary must be a positive number greater than 0.";
    }
    if (!form.department) next.department = "Please select a department.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      const currentEmployee = await getEmployee(id);
      const updatedEmployee = {
        ...currentEmployee,
        empName: { firstName: form.firstName.trim(), lastName: form.lastName.trim() },
        empSalary: Number(form.salary),
        depId: Number(form.department),
        empGender: form.gender,
        empBirthdate: form.birthdate
        // Keep dependents, supervisorId and other advanced/nested data from currentEmployee.
      };
      await updateEmployee(id, updatedEmployee);
      window.alert("Employee profile updated successfully!");
      navigate("/");
    } catch {
      window.alert("Update failed. Please try again.");
    }
  };

  if (loading) return <p>Loading information...</p>;

  return (
    <section className="form-card">
      <h1>Edit Employee Profile</h1>
      <form onSubmit={submit} noValidate>
        <label>First Name
          <input name="firstName" value={form.firstName} onChange={change} />
          {errors.firstName && <small className="error-message">{errors.firstName}</small>}
        </label>
        <label>Last Name
          <input name="lastName" value={form.lastName} onChange={change} />
          {errors.lastName && <small className="error-message">{errors.lastName}</small>}
        </label>
        <label>Salary (VND)
          <input name="salary" type="number" min="1" value={form.salary} onChange={change} />
          {errors.salary && <small className="error-message">{errors.salary}</small>}
        </label>
        <label>Department
          <select name="department" value={form.department} onChange={change}>
            <option value="">-- Select Department --</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>{department.depName}</option>
            ))}
          </select>
          {errors.department && <small className="error-message">{errors.department}</small>}
        </label>
        <label>Gender
          <select name="gender" value={form.gender} onChange={change}>
            <option>Male</option><option>Female</option>
          </select>
        </label>
        <label>Date of Birth
          <input name="birthdate" type="date" value={form.birthdate} onChange={change} />
        </label>
        <div className="button-row">
          <button className="button" type="submit">Save Changes</button>
          <button className="button secondary" type="button" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </section>
  );
}