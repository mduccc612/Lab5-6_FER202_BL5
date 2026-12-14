import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetail from "./pages/employeeDetail";
import EmployeeCreate from "./pages/EmployeeCreate";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<EmployeeList />} />
                <Route path="/employee/detail/:id" element={<EmployeeDetail />} />
                <Route path="/employee/create" element={<EmployeeCreate />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;