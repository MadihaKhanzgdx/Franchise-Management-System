import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import './App.css'

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import Products from "./pages/admin/Products";
import Branches from "./pages/admin/Branches";

// Manager
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import Inventory from "./pages/manager/Inventory";
import Employees from "./pages/manager/Employees";

// User
import UserDashboard from "./pages/user/UserDashboard";
import Order from "./pages/user/Order";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/branches" element={<Branches />} />

        {/* Manager */}
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/manager/inventory" element={<Inventory />} />
        <Route path="/manager/employees" element={<Employees />} />

        {/* User */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/order" element={<Order />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;