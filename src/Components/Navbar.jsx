import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  return (
    <AppBar position="sticky" color="error">

      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            cursor: "pointer",
            fontSize: { xs: "16px", sm: "20px" }, // responsive text
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
          onClick={() => navigate("/")}
        >
          Docky Sample Platform
        </Typography>

        <Box>

          <Button
            variant="outlined"
            size="small"
            sx={{
              color: "#fff",
              borderColor: "#fff",
              mx: { xs: 0.5, sm: 1 },
              fontSize: { xs: "12px", sm: "14px" },
              "&:hover": {
                borderColor: "#fff"
              }
            }}
            onClick={() => navigate("/")}
          >
            Home
          </Button>

          <Button
            variant="contained"
            size="small"
            sx={{
              backgroundColor: "#fff",
              color: "#d32f2f",
              ml: { xs: 0.5, sm: 2 },
              fontSize: { xs: "12px", sm: "14px" }
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;