import React, { useState } from "react"; // ✅ React import included
import Sidebar from "../../components/Sidebar";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Avatar, Typography, Grid
} from "@mui/material";

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Zinger Burger", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6G52Co8FCKdUL779h7OWmBjWLd64E05y4iQ&s" },
    { id: 2, name: "Fries", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhyyK3vkbwa4btTbtFuWYAv3BRSFhLIIdQmA&s" },
    { id: 3, name: "Cold Drink", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiFg8xAxADTOXto6UntGguvQ8VOI9eNlDg9w&s" },
    { id: 4, name: "Cheese Burger", price: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmNsMACepHfmm_r6iS3x56D7nwwsUAhe4RJg&s" },
    { id: 5, name: "Chicken Sandwich", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA6te-hLWS36Vu_I7pJRmtaeyPo6oFFKVP_g&s" },
    { id: 6, name: "Veggie Pizza", price: 600, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaBqtszEadNMiZGHdXAViPK82HppPRTwFBZA&s" },
    { id: 7, name: "Pepperoni Pizza", price: 650, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXI_Ua2jMB71abWMT7ekTLu2hlGyubFT7rTg&s" },
    { id: 8, name: "Hotdog", price: 250, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHeLkcqgOn3kYqsOfP0m7pfCNh2OOQXuL4hg&s" },
    { id: 9, name: "Chicken Wings", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUgxkqDnV008d1D_HM5Gckb9_TsdyPUeyR_w&s" },
    { id: 10, name: "Nuggets", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBClqvj7ykooJhE2TigBHFJ7wNu1Mm66MaLQ&s" },
    { id: 11, name: "French Toast", price: 200, img: "https://cdn.loveandlemons.com/wp-content/uploads/2024/08/french-toast-recipe-500x500.jpg" },
    { id: 12, name: "Pasta", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9V7S_oW8He6mjk42wrWC3pqPtNHrOk2yiVg&s" },
    { id: 13, name: "Salad", price: 250, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa7SstcVQ8IkIndP-K9E2J2Tm2tt9hogq1Gg&s" },
    { id: 14, name: "Coffee", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqZoe4singAQUmFXw2NBvG1P_DailrK514QQ&s" },
    { id: 15, name: "Muffin", price: 120, img: "https://www.lifeloveandsugar.com/wp-content/uploads/2025/04/Chocolate-Muffins2.jpg" },
    { id: 16, name: "Chocolate Cake", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuxJU6uv_6PClyFkPEAGFa3zTpGMRJ7in24w&s" },
    { id: 17, name: "Ice Cream", price: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe8RhHd2739jacktd3dJDhp0JAIBHwknjzMQ&s" },
    { id: 18, name: "Donut", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOLfbKpeIQjqJIF0eOEg9JKMwuUNCBQn6jYw&s" },
    { id: 19, name: "Cupcake", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYlFG9YffauZHD8oKWxgz_dXf32a0zR0vDIg&s" },
    { id: 20, name: "Lemonade", price: 120, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyk8Vs1ytFLhX_2ctZ2DltALKeSDtnfk0Jtg&s" },
  ]);

  // Delete handler example
  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <Sidebar role="admin" />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <Typography variant="h4" gutterBottom>Product Management</Typography>

        <TableContainer component={Paper} style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <Table>
            <TableHead style={{ backgroundColor: "#388e3c" }}>
              <TableRow>
                <TableCell style={{ color: "#fff" }}>ID</TableCell>
                <TableCell style={{ color: "#fff" }}>Image</TableCell>
                <TableCell style={{ color: "#fff" }}>Product Name</TableCell>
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
                        <Button variant="contained" color="primary" size="small">Edit</Button>
                      </Grid>
                      <Grid item>
                        <Button onClick={() => handleDelete(p.id)} variant="contained" color="secondary" size="small">Delete</Button>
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