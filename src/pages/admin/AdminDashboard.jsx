import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import {
  Card, CardContent, Typography, Grid, Button, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar
} from "@mui/material";

export default function AdminDashboard() {
  const [branches, setBranches] = useState([
    { id: 1, name: "Lahore Branch", location: "Lahore", employees: 5 },
    { id: 2, name: "Karachi Branch", location: "Karachi", employees: 6 },
    { id: 3, name: "Islamabad Branch", location: "Islamabad", employees: 4 },
  ]);

  const [products, setProducts] = useState([
    { id: 1, name: "Zinger Burger", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6G52Co8FCKdUL779h7OWmBjWLd64E05y4iQ&s" },
    { id: 2, name: "Fries", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhyyK3vkbwa4btTbtFuWYAv3BRSFhLIIdQmA&s" },
    { id: 3, name: "Cold Drink", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiFg8xAxADTOXto6UntGguvQ8VOI9eNlDg9w&s" },
  ]);

  const [offers, setOffers] = useState([
    { id: 1, discount: "20% OFF" },
    { id: 2, discount: "Buy 1 Get 1 Free" },
  ]);

  const deleteBranch = (id) => setBranches(branches.filter(b => b.id !== id));
  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));
  const deleteOffer = (id) => setOffers(offers.filter(o => o.id !== id));

  const editBranch = (id) => alert("Edit Branch " + id);
  const editProduct = (id) => alert("Edit Product " + id);
  const editOffer = (id) => alert("Edit Offer " + id);

  return (
    <div>
      <Sidebar role="admin" />
      <div style={{
        marginLeft: "240px",
        padding: "20px",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}>
        <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>

        {/* Summary Cards */}
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Card style={{ backgroundColor: "#1976d2", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Branches</Typography>
                <Typography variant="h4">{branches.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card style={{ backgroundColor: "#388e3c", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Products</Typography>
                <Typography variant="h4">{products.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card style={{ backgroundColor: "#f57c00", color: "#fff" }}>
              <CardContent>
                <Typography variant="h6">Offers</Typography>
                <Typography variant="h4">{offers.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Branches Table */}
        <Typography variant="h5" style={{ marginTop: "30px" }}>Branches</Typography>
        <TableContainer component={Paper} style={{
          marginBottom: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          overflowX: "auto"
        }}>
          <Table style={{ minWidth: "600px" }}>
            <TableHead style={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell style={{ color: "#fff" }}>ID</TableCell>
                <TableCell style={{ color: "#fff" }}>Name</TableCell>
                <TableCell style={{ color: "#fff" }}>Location</TableCell>
                <TableCell style={{ color: "#fff" }}>Employees</TableCell>
                <TableCell style={{ color: "#fff" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {branches.map(b => (
                <TableRow key={b.id} hover>
                  <TableCell>{b.id}</TableCell>
                  <TableCell>{b.name}</TableCell>
                  <TableCell>{b.location}</TableCell>
                  <TableCell>{b.employees}</TableCell>
                  <TableCell>
                    <Button onClick={() => editBranch(b.id)} variant="contained" color="primary" size="small" style={{ marginRight: 5 }}>Edit</Button>
                    <Button onClick={() => deleteBranch(b.id)} variant="contained" color="secondary" size="small">Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Products Table */}
        <Typography variant="h5">Products</Typography>
        <TableContainer component={Paper} style={{
          marginBottom: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          overflowX: "auto"
        }}>
          <Table style={{ minWidth: "600px" }}>
            <TableHead style={{ backgroundColor: "#388e3c" }}>
              <TableRow>
                <TableCell style={{ color: "#fff" }}>ID</TableCell>
                <TableCell style={{ color: "#fff" }}>Image</TableCell>
                <TableCell style={{ color: "#fff" }}>Name</TableCell>
                <TableCell style={{ color: "#fff" }}>Price (₹)</TableCell>
                <TableCell style={{ color: "#fff" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map(p => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.id}</TableCell>
                  <TableCell><Avatar variant="rounded" src={p.img} alt={p.name} /></TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.price}</TableCell>
                  <TableCell>
                    <Grid container spacing={1}>
                      <Grid item>
                        <Button onClick={() => editProduct(p.id)} variant="contained" color="primary" size="small">Edit</Button>
                      </Grid>
                      <Grid item>
                        <Button onClick={() => deleteProduct(p.id)} variant="contained" color="secondary" size="small">Delete</Button>
                      </Grid>
                    </Grid>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Offers Table */}
        <Typography variant="h5">Offers</Typography>
        <TableContainer component={Paper} style={{
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          overflowX: "auto"
        }}>
          <Table style={{ minWidth: "400px" }}>
            <TableHead style={{ backgroundColor: "#f57c00" }}>
              <TableRow>
                <TableCell style={{ color: "#fff" }}>ID</TableCell>
                <TableCell style={{ color: "#fff" }}>Discount</TableCell>
                <TableCell style={{ color: "#fff" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {offers.map(o => (
                <TableRow key={o.id} hover>
                  <TableCell>{o.id}</TableCell>
                  <TableCell>{o.discount}</TableCell>
                  <TableCell>
                    <Grid container spacing={1}>
                      <Grid item>
                        <Button onClick={() => editOffer(o.id)} variant="contained" color="primary" size="small">Edit</Button>
                      </Grid>
                      <Grid item>
                        <Button onClick={() => deleteOffer(o.id)} variant="contained" color="secondary" size="small">Delete</Button>
                      </Grid>
                    </Grid>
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