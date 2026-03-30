import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      position: "fixed",
      background: "#1976d2",
      color: "#fff",
      padding: "20px"
    }}>
      <h3>{role.toUpperCase()} MENU</h3>
      <hr style={{ border: "1px solid #fff" }} />

      {role === "admin" && (
        <>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/admin">Dashboard</Link>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/admin/products">Products</Link>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/admin/branches">Branches</Link>
        </>
      )}

      {role === "manager" && (
        <>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/manager">Dashboard</Link>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/manager/employees">Employees</Link>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/manager/inventory">Inventory</Link>
        </>
      )}

      {role === "user" && (
        <>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/user">Home</Link>
          <Link style={{ color: "#fff", display: "block", margin: "10px 0" }} to="/user/order">Place Order</Link>
        </>
      )}
    </div>
  );
}