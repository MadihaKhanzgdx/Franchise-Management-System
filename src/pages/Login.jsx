import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (email === "admin@gmail.com") navigate("/admin");
    else if (email === "manager@gmail.com") navigate("/manager");
    else navigate("/user");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{
        background: "linear-gradient(135deg, #121212 0%, #1f1f1f 100%)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          padding: 6,
          borderRadius: 3,
          minWidth: 350,
          textAlign: "center",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(25, 25, 25, 0.95)", // dark card
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#42a5f5" }}
        >
          Login
        </Typography>

        <TextField
          fullWidth
          placeholder="Enter Email"
          variant="outlined"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            marginY: 2,
            input: { color: "#fff" },
            fieldset: { borderColor: "#555" },
            "&:hover fieldset": { borderColor: "#42a5f5" },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon sx={{ color: "#42a5f5" }} />
              </InputAdornment>
            ),
          }}
        />

        <Button
          fullWidth
          onClick={handleLogin}
          sx={{
            paddingY: 1.5,
            background: "linear-gradient(45deg, #1976d2, #42a5f5)",
            color: "#fff",
            fontWeight: "bold",
            "&:hover": {
              background: "linear-gradient(45deg, #1565c0, #1e88e5)",
            },
          }}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}