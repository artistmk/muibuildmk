import React from "react";
import { Box, Typography, Container } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#d32f2f",
        color: "#fff",
        py: 4,
        mt: 6
      }}
    >
      <Container maxWidth="lg">

        <Typography variant="h6" textAlign="center" gutterBottom>
          Docky Sample Platform
        </Typography>

        <Typography textAlign="center" sx={{ opacity: 0.8 }}>
          Online Coaching Management System
        </Typography>

        <Typography textAlign="center" sx={{ mt: 2, fontSize: "14px" }}>
          © {new Date().getFullYear()} Docky Platform. All rights reserved.
        </Typography>

      </Container>
    </Box>
  );
};

export default Footer;