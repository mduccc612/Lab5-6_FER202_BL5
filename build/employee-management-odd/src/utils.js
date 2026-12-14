export const fullName = (employee) =>
  `${employee?.empName?.firstName || ""} ${employee?.empName?.lastName || ""}`.trim();

export const departmentName = (employee, departments) => {
  const department = departments.find((d) => String(d.id) === String(employee.depId));
  return department?.depName || "Unknown department";
};

export const employeeProjectSummary = (employeeId, workons, projects) => {
  const assignments = workons.filter((w) => String(w.empId) === String(employeeId));
  if (assignments.length === 0) return "Has not participated in any project";

  return assignments.map((assignment) => {
    const project = projects.find((p) => String(p.id) === String(assignment.proId));
    return `${project?.proName || "Unknown project"} (${assignment.workHours} hours)`;
  }).join("; ");
};

export const employeeTotalHours = (employeeId, workons) =>
  workons
    .filter((w) => String(w.empId) === String(employeeId))
    .reduce((total, assignment) => total + Number(assignment.workHours || 0), 0);

export const formatSalary = (salary) =>
  `${Number(salary || 0).toLocaleString("en-US")} VND`;

export const formatDate = (date) => {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? date : parsed.toLocaleDateString("en-GB");
};