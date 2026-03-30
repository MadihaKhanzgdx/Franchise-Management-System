import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

export default function ManagerDashboard() {
  // Employees State - ✅ Already correct
  const [employees, setEmployees] = useState([
    { id: 1, name: "Ali Khan", role: "Cashier" },
    { id: 2, name: "Sara Ahmed", role: "Chef" },
    { id: 3, name: "Ahmed Raza", role: "Waiter" },
  ]);

  const [inventory, setInventory] = useState([
    { id: 1, item: "Zinger Burger", quantity: 50 },
    { id: 2, item: "Fries", quantity: 100 },
    { id: 3, item: "Cold Drink", quantity: 80 },
  ]);

  const [orders, setOrders] = useState([
    { id: 1, customer: "Ali", product: "Zinger Burger", status: "Pending" },
    { id: 2, customer: "Sara", product: "Fries", status: "Completed" },
    { id: 3, customer: "Ahmed", product: "Cold Drink", status: "Pending" },
  ]);

  // ✅ Add these handler functions to make buttons functional
  const handleEditEmployee = (id) => {
    console.log("Edit employee:", id);
    // Add your edit logic here
  };

  const handleRemoveEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const handleEditInventory = (id) => {
    console.log("Edit inventory:", id);
  };

  const handleRemoveInventory = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const handleUpdateOrder = (id) => {
    setOrders(orders.map(order => 
      order.id === id 
        ? { ...order, status: "Completed" }
        : order
    ));
  };

  const handleCancelOrder = (id) => {
    setOrders(orders.filter(order => order.id !== id));
  };

  return (
    <div>
      <Sidebar role="manager" />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <Typography variant="h4" gutterBottom>
          Manager Dashboard
        </Typography>

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={4}>
            <Card sx={{ bgcolor: "#1976d2", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Employees</Typography>
                <Typography variant="h4">{employees.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ bgcolor: "#388e3c", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Inventory Items</Typography>
                <Typography variant="h4">{inventory.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ bgcolor: "#f57c00", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Orders</Typography>
                <Typography variant="h4">{orders.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Employees Table */}
        <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
          Employees ({employees.length})
        </Typography>
        <TableContainer 
          component={Paper} 
          sx={{ mb: 3, boxShadow: 2 }}
        >
          <Table>
            <TableHead sx={{ bgcolor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>ID</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Name</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Role</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>{employee.id}</TableCell>
                  <TableCell>{employee.name}</TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>
                    <Button 
                      size="small" 
                      variant="contained" 
                      sx={{ mr: 1 }}
                      onClick={() => handleEditEmployee(employee.id)}
                    >
                      Edit
                    </Button>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      color="error"
                      onClick={() => handleRemoveEmployee(employee.id)}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Inventory Table */}
        <Typography variant="h5" sx={{ mb: 1 }}>
          Inventory ({inventory.length})
        </Typography>
        <TableContainer 
          component={Paper} 
          sx={{ mb: 3, boxShadow: 2 }}
        >
          <Table>
            <TableHead sx={{ bgcolor: "#388e3c" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>ID</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Item</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Quantity</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.item}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>
                    <Button 
                      size="small" 
                      variant="contained" 
                      sx={{ mr: 1 }}
                      onClick={() => handleEditInventory(item.id)}
                    >
                      Edit
                    </Button>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      color="error"
                      onClick={() => handleRemoveInventory(item.id)}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Orders Table */}
        <Typography variant="h5" sx={{ mb: 1 }}>
          Orders ({orders.length})
        </Typography>
        <TableContainer 
          component={Paper} 
          sx={{ mb: 3, boxShadow: 2 }}
        >
          <Table>
            <TableHead sx={{ bgcolor: "#f57c00" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>ID</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Customer</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Product</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 'bold' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>
                    <span style={{ 
                      color: order.status === 'Completed' ? 'green' : 'orange',
                      fontWeight: 'bold'
                    }}>
                      {order.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button 
                      size="small" 
                      variant="contained" 
                      sx={{ mr: 1 }}
                      onClick={() => handleUpdateOrder(order.id)}
                    >
                      Update
                    </Button>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      color="error"
                      onClick={() => handleCancelOrder(order.id)}
                    >
                      Cancel
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}