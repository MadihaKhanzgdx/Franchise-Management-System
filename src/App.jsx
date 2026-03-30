import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import './App.css'


import AdminDashboard from "./pages/admin/AdminDashboard";
import Products from "./pages/admin/Products";
import Branches from "./pages/admin/Branches";


import ManagerDashboard from "./pages/manager/ManagerDashboard";
import Inventory from "./pages/manager/Inventory";
import Employees from "./pages/manager/Employees";


import UserDashboard from "./pages/user/UserDashboard";
import Order from "./pages/user/Order";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />


        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/branches" element={<Branches />} />


        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/manager/inventory" element={<Inventory />} />
        <Route path="/manager/employees" element={<Employees />} />


        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/order" element={<Order />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;