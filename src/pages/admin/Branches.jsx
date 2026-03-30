import React from "react";
import Sidebar from "../../components/Sidebar";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Chip, Grid, Button } from "@mui/material";

export default function Branches() {
  const branches = [
    { id: 1, name: "Lahore Branch", location: "Lahore", employees: 5 },
    { id: 2, name: "Karachi Branch", location: "Karachi", employees: 6 },
    { id: 3, name: "Islamabad Branch", location: "Islamabad", employees: 4 },
    { id: 4, name: "Multan Branch", location: "Multan", employees: 3 },
  ];

  return (
    <div>
      <Sidebar role="admin" />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <Typography variant="h4" gutterBottom>Branches</Typography>

        <TableContainer component={Paper} style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.2)", borderRadius: "12px" }}>
          <Table>
            <TableHead style={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell style={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
                <TableCell style={{ color: "#fff", fontWeight: "bold" }}>Branch Name</TableCell>
                <TableCell style={{ color: "#fff", fontWeight: "bold" }}>Location</TableCell>
                <TableCell style={{ color: "#fff", fontWeight: "bold" }}>Employees</TableCell>
                <TableCell style={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {branches.map((b, index) => (
                <TableRow key={b.id} hover style={{ backgroundColor: index % 2 === 0 ? "#f5f5f5" : "#fff" }}>
                  <TableCell>{b.id}</TableCell>
                  <TableCell>{b.name}</TableCell>
                  <TableCell>{b.location}</TableCell>
                  <TableCell>
                    <Chip label={`${b.employees} Emp`} color={b.employees > 5 ? "success" : "primary"} style={{ fontWeight: "bold" }} />
                  </TableCell>
                  <TableCell>
                    <Grid container spacing={1}>
                      <Grid item>
                        <Button variant="contained" color="primary" size="small" style={{ borderRadius: "8px", boxShadow: "0 3px 8px rgba(0,0,0,0.2)" }}>Edit</Button>
                      </Grid>
                      <Grid item>
                        <Button variant="contained" color="secondary" size="small" style={{ borderRadius: "8px", boxShadow: "0 3px 8px rgba(0,0,0,0.2)" }}>Delete</Button>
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