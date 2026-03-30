import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField } from "@mui/material";

export default function Order() {
  const [orders, setOrders] = useState([
      { id: 1, product: "Zinger Burger", quantity: 1, price: 450 },
    { id: 2, product: "Fries", quantity: 1, price: 150 },
    { id: 3, product: "Cold Drink", quantity: 1, price: 100 },
    { id: 4, product: "Cheese Burger", quantity: 1, price: 500 },
    { id: 5, product: "Chicken Sandwich", quantity: 1, price: 350 },
    { id: 6, product: "Veggie Pizza", quantity: 1, price: 600 },
    { id: 7, product: "Pepperoni Pizza", quantity: 1, price: 650 },
    { id: 8, product: "Hotdog", quantity: 1, price: 250 },
    { id: 9, product: "Chicken Wings", quantity: 1, price: 400 },
    { id: 10, product: "Nuggets", quantity: 1, price: 300 },
    { id: 11, product: "French Toast", quantity: 1, price: 200 },
    { id: 12, product: "Pasta", quantity: 1, price: 350 },
   
    
  ]);

  const [newOrder, setNewOrder] = useState({ product: "", quantity: 1, price: "" });

  const handleAdd = () => {
    if (newOrder.product && newOrder.price) {
      setOrders([...orders, { id: orders.length + 1, ...newOrder }]);
      setNewOrder({ product: "", quantity: 1, price: "" });
    } else {
      alert("Please enter product name and price");
    }
  };

  return (
    <div>
      <Sidebar role="user" />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <h2>Place Your Order</h2>

        {/* Add New Order Form */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <TextField
            label="Product Name"
            variant="outlined"
            size="small"
            value={newOrder.product}
            onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })}
          />
          <TextField
            label="Quantity"
            type="number"
            variant="outlined"
            size="small"
            value={newOrder.quantity}
            onChange={(e) => setNewOrder({ ...newOrder, quantity: parseInt(e.target.value) })}
          />
          <TextField
            label="Price"
            type="number"
            variant="outlined"
            size="small"
            value={newOrder.price}
            onChange={(e) => setNewOrder({ ...newOrder, price: parseInt(e.target.value) })}
          />
          <Button variant="contained" color="primary" onClick={handleAdd}>
            Add Order
          </Button>
        </div>

        {/* Orders Table */}
        <TableContainer component={Paper} style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <Table>
            <TableHead style={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell style={{ color: "#fff" }}>ID</TableCell>
                <TableCell style={{ color: "#fff" }}>Product</TableCell>
                <TableCell style={{ color: "#fff" }}>Quantity</TableCell>
                <TableCell style={{ color: "#fff" }}>Price (₹)</TableCell>
                <TableCell style={{ color: "#fff" }}>Total (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} hover style={{ cursor: "pointer" }}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>{order.price}</TableCell>
                  <TableCell>{order.price * order.quantity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Total Amount */}
        <div style={{ marginTop: "20px", textAlign: "right", fontSize: "18px", fontWeight: "bold" }}>
          Total Amount: ₹{orders.reduce((acc, o) => acc + o.price * o.quantity, 0)}
        </div>

        {/* Submit Button */}
        <div style={{ marginTop: "20px", textAlign: "right" }}>
          <Button variant="contained" color="secondary">
            Submit Orders
          </Button>
        </div>
      </div>
    </div>
  );
}