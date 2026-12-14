export const getFullName = (employeeOrName) => {
  if (!employeeOrName) return "";
  const empName = employeeOrName.empName ? employeeOrName.empName : employeeOrName;
  return `${empName.lastName || ""} ${empName.firstName || ""}`.trim();
};

export const getDepartmentName = (employeeOrDepId, departments) => {
  if (!employeeOrDepId) return "Unknown";
  const depId =
    typeof employeeOrDepId === "object" ? employeeOrDepId.depId : employeeOrDepId;
  const dept = departments.find((d) => String(d.id) === String(depId));
  return dept ? dept.depName : "Unknown";
};

export const getEmployeeProjects = (empId, workons, projects) => {
  const empWorkons = workons.filter((w) => String(w.empId) === String(empId));
  if (empWorkons.length === 0) return "Has not participated";
  return empWorkons
    .map((w) => {
      const project = projects.find((p) => String(p.id) === String(w.proId));
      return project ? project.proName : `Project #${w.proId}`;
    })
    .join(", ");
};

export const getEmployeeProjectDetails = (empId, workons, projects) => {
  const empWorkons = workons.filter((w) => String(w.empId) === String(empId));
  return empWorkons.map((w) => {
    const project = projects.find((p) => String(p.id) === String(w.proId));
    return {
      proId: w.proId,
      proName: project ? project.proName : `Project #${w.proId}`,
      workHours: Number(w.workHours) || 0,
    };
  });
};

export const getTotalWorkingHours = (empId, workons) => {
  return workons
    .filter((w) => String(w.empId) === String(empId))
    .reduce((sum, w) => sum + (Number(w.workHours) || 0), 0);
};

export const formatSalary = (salary) => {
  return `${Number(salary || 0).toLocaleString("vi-VN")} VNĐ`;
};
