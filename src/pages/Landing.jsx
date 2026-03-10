import React from "react";
import { Box, Typography, Button, Grid, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import landingImage from '../assets/landing2.jpg'
// import Footer from "../Components/Footer";

const Landing = () => {

  const navigate = useNavigate();

  return (
    <>
    <Container maxWidth="lg"
    sx={{ mt: { xs: 4, md: 6 } }}>
        
      <Grid
        container
        spacing={4}
        alignItems="center"
        sx={{ minHeight: "80vh" }}>

        <Grid item xs={12} md={6}>

          <Typography
            variant="h3"
            fontWeight="bold"
            gutterBottom>
            Smart Online Coaching Platform
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ mb: 3 }}>
            Manage classes, track attendance, and monitor student
            progress - dev notes mk.
          </Typography>

          <Button
            variant="contained"
            size="large"
            color="error"
            sx={{ mr: 2 }}
            onClick={() => navigate("/login")}>
            Login
          </Button>

          <Button
            variant="outlined"
            color="error"
            size="large">
            Learn More
          </Button>

        </Grid>

        <Grid item xs={12} md={6}>

          <Box
            component="img"
            src={landingImage}
            alt="online learning"
            sx={{
                width: "100%",
                maxWidth: "350px",
                height: "auto",
                borderRadius: 3,
                display: "block",
                margin: "0 auto",}}/>

        </Grid>

      </Grid>

     <Box sx={{ py: 10 }}>

  <Typography
    variant="h4"
    textAlign="center"
    fontWeight="bold"
    gutterBottom>
    Platform Features
  </Typography>

  <Grid container spacing={4} mt={3}>

    <Grid item xs={12} md={4}>
      <Box
        sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            boxShadow: 3,
            height: "100%",
            backgroundColor: "#fff"
        }}
      >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Class Scheduling
        </Typography>

        <Typography color="text.secondary">
          Teachers can schedule online classes and notify students easily.
        </Typography>
      </Box>
    </Grid>

    <Grid item xs={12} md={4}>
      <Box
        sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            boxShadow: 3,
            height: "100%",
            backgroundColor: "#fff"
        }}
        >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Attendance Tracking
        </Typography>

        <Typography color="text.secondary">
          Track student attendance automatically for every session.
        </Typography>
      </Box>
    </Grid>

    <Grid item xs={12} md={4}>
      <Box
        sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            boxShadow: 3,
            height: "100%",
            backgroundColor: "#fff"
        }}
        >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Parent Monitoring
        </Typography>

        <Typography color="text.secondary">
          Parents can monitor attendance and student progress easily.
        </Typography>
      </Box>
    </Grid>

  </Grid>

</Box>
    </Container>

    {/* <Footer/> */}
          </>
  );
};

export default Landing;