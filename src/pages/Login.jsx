import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    // temporary demo logic
    if (email.includes("teacher")) {
      navigate("/teacherdash");
    } 
    else if (email.includes("student")) {
      navigate("/studentdash");
    } 
    else if (email.includes("parent")) {
      navigate("/parentdash");
    } 
    else {
      alert("Invalid login");
    }

  };

  return (
    <Container maxWidth="sm">

      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>

        <Paper elevation={4} sx={{ p: 4, width: "100%", borderRadius: 3 }}>

          <Typography
            variant="h4"
            textAlign="center"
            fontWeight="bold"
            gutterBottom>
            Login
          </Typography>

          <Typography
            textAlign="center"
            color="text.secondary"
            mb={3}>
            Login To Continue
          </Typography>

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>

          <Button
            fullWidth
            variant="contained"
            color="error"
            sx={{ mt: 3 }}
            onClick={handleLogin}>
            Login
          </Button>

        </Paper>

      </Box>

    </Container>
  );
};

export default Login;