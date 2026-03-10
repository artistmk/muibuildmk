import React from "react";
import { Container, Grid, Card, CardContent, Typography, Box } from "@mui/material";

import FactCheckIcon from "@mui/icons-material/FactCheck";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

const ParentDashboard = () => {
  return (
    <Container sx={{ mt: 5, mb: 5 }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
        Parent Dashboard
      </Typography>

      <Grid container spacing={4} mt={2} justifyContent="center">

        {/* Attendance */}
        <Grid item xs={12} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              width: "100%",
              maxWidth: 300,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <FactCheckIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Attendance
              </Typography>

              <Typography color="text.secondary">
                Monitor student attendance
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Progress */}
        <Grid item xs={12} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              width: "100%",
              maxWidth: 300,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <TrendingUpIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Progress
              </Typography>

              <Typography color="text.secondary">
                Track academic performance
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Classes */}
        <Grid item xs={12} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              width: "100%",
              maxWidth: 300,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <EventNoteIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Upcoming Classes
              </Typography>

              <Typography color="text.secondary">
                View scheduled classes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Recorded Lectures */}
        <Grid item xs={12} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              width: "100%",
              maxWidth: 300,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <PlayCircleIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Recorded Lectures
              </Typography>

              <Typography color="text.secondary">
                Watch recorded class sessions
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Container>
  );
};

export default ParentDashboard;