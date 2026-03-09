import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  return (
    <AppBar position="sticky" color="error">

      <Toolbar>

        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/")}>
          Docky Sample Platform
        </Typography>

        <Button
  variant="outlined"
  sx={{
    color: "#fff",
    borderColor: "#fff",
    mx: 1,
    "&:hover": {
    borderColor: "#fff"}}}
    onClick={() => navigate("/")}>
    Home
   </Button>

  <Button
   variant="contained"
    sx={{
    backgroundColor: "#fff",
    color: "#d32f2f",
    ml: 2}}
    onClick={() => navigate("/login")}>
    Login
  </Button>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;