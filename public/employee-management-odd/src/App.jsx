import { Navigate, Route, Routes } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList.jsx";
import EmployeeDetail from "./pages/EmployeeDetail.jsx";
import EmployeeEdit from "./pages/EmployeeEdit.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/employee/detail/:id" element={<EmployeeDetail />} />
          <Route path="/employee/edit/:id" element={<EmployeeEdit />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}