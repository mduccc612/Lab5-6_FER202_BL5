import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getEmployees,
  getDepartments,
  getProjects,
  getWorkons,
  deleteEmployee
} from "../api";

import {
  getFullName,
  getDepartmentName,
  getEmployeeProjects,
  getTotalWorkingHours,
  formatSalary
} from "../utils";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedDepartments, setSelectedDepartments] = useState([]);

  const [loading, setLoading] = useState(true);

  // Load all data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const employeeData = await getEmployees();
      const departmentData = await getDepartments();
      const projectData = await getProjects();
      const workonData = await getWorkons();

      setEmployees(employeeData);
      setDepartments(departmentData);
      setProjects(projectData);
      setWorkons(workonData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Search and Filter
  const filteredEmployees = employees.filter((employee) => {
    const firstName = employee.empName.firstName.toLowerCase();
    const lastName = employee.empName.lastName.toLowerCase();

    const keyword = search.toLowerCase().trim();

    const matchSearch =
      firstName.includes(keyword) ||
      lastName.includes(keyword);

    const matchDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.includes(String(employee.depId));

    return matchSearch && matchDepartment;
  });

  // Sort salary descending
  const sortedEmployees = [...filteredEmployees].sort(
    (a, b) => Number(b.empSalary) - Number(a.empSalary)
  );

  // Checkbox filter
  const handleDepartmentChange = (departmentId) => {
    const id = String(departmentId);

    if (selectedDepartments.includes(id)) {
      setSelectedDepartments(
        selectedDepartments.filter((item) => item !== id)
      );
    } else {
      setSelectedDepartments([
        ...selectedDepartments,
        id
      ]);
    }
  };

  // Reset filter
  const resetFilter = () => {
    setSelectedDepartments([]);
  };

  // Delete employee
  const handleDelete = async (employee) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete " +
      getFullName(employee) +
      "?"
    );

    if (confirmDelete) {
      try {
        await deleteEmployee(employee.id);

        setEmployees(
          employees.filter(
            (item) => item.id !== employee.id
          )
        );

        window.alert("Employee deleted successfully!");
      } catch (error) {
        console.error(error);
        window.alert("Delete failed!");
      }
    }
  };

  if (loading) {
    return <h3>Loading information...</h3>;
  }

  return (
    <div className="directory-layout">

      {/* Department Sidebar */}
      <aside className="sidebar">

        <h3>Departments Filter</h3>

        {departments.map((department) => (
          <label
            className="checkbox-row"
            key={department.id}
          >
            <input
              type="checkbox"
              checked={selectedDepartments.includes(
                String(department.id)
              )}
              onChange={() =>
                handleDepartmentChange(department.id)
              }
            />

            {department.depName}
          </label>
        ))}

        <button
          className="button secondary full-width"
          onClick={resetFilter}
        >
          Reset Filter
        </button>

      </aside>

      {/* Employee Directory */}
      <section className="directory">

        <h1>Employee Directory</h1>

        {/* Search */}
        <input
          type="text"
          className="search-input"
          placeholder="Search by Employee Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Employee Table */}
        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>Participating Projects (Total Hours)</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {sortedEmployees.map((employee) => (
                <tr key={employee.id}>

                  <td>{employee.id}</td>

                  <td>{getFullName(employee)}</td>

                  <td>{formatSalary(employee.empSalary)}</td>

                  <td>
                    {getDepartmentName(
                      employee,
                      departments
                    )}
                  </td>

                  <td className="center">
                    {employee.dependents.length}
                  </td>

                  <td>
                    {getEmployeeProjects(
                      employee.id,
                      workons,
                      projects
                    )}

                    <br />

                    <small>
                      Total:{" "}
                      {getTotalWorkingHours(
                        employee.id,
                        workons
                      )}{" "}
                      hours
                    </small>
                  </td>

                  <td className="actions">

                    {/* Detail */}
                    <Link
                      className="button small"
                      to={`/employee/detail/${employee.id}`}
                    >
                      Detail
                    </Link>

                    {/* Edit */}
                    <Link
                      className="button small secondary"
                      to={`/employee/edit/${employee.id}`}
                    >
                      Edit
                    </Link>

                    {/* Delete */}
                    <button
                      className="button small danger"
                      onClick={() => handleDelete(employee)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

              {sortedEmployees.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty">
                    No employees found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default EmployeeList;