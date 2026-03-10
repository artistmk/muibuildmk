import React from "react";
import { Container, Grid, Card, CardContent, Typography, Box } from "@mui/material";

import EventNoteIcon from "@mui/icons-material/EventNote";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import UpdateIcon from "@mui/icons-material/Update";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const StudentDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
        Student Dashboard
      </Typography>

      <Grid
        container
        spacing={4}
        mt={2}
        justifyContent="center"
      >

        <Grid item xs={12} sm={6} md={6} lg={4} display="flex" justifyContent="center">
          <Card sx={{ p:3, maxWidth:320, width:"100%", textAlign:"center", borderRadius:3, boxShadow:3, transition:"0.3s", "&:hover":{transform:"translateY(-5px)"}}}>
            <CardContent>
              <Box color="error.main" mb={2}>
                <EventNoteIcon sx={{ fontSize:40 }} />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                Upcoming Classes
              </Typography>
              <Typography color="text.secondary">
                View your scheduled classes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={4} display="flex" justifyContent="center">
          <Card sx={{ p:3, maxWidth:320, width:"100%", textAlign:"center", borderRadius:3, boxShadow:3, transition:"0.3s", "&:hover":{transform:"translateY(-5px)"}}}>
            <CardContent>
              <Box color="error.main" mb={2}>
                <FactCheckIcon sx={{ fontSize:40 }} />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                Attendance
              </Typography>
              <Typography color="text.secondary">
                Check your attendance record
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={4} display="flex" justifyContent="center">
          <Card sx={{ p:3, maxWidth:320, width:"100%", textAlign:"center", borderRadius:3, boxShadow:3, transition:"0.3s", "&:hover":{transform:"translateY(-5px)"}}}>
            <CardContent>
              <Box color="error.main" mb={2}>
                <UpdateIcon sx={{ fontSize:40 }} />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                Request Reschedule
              </Typography>
              <Typography color="text.secondary">
                Ask teacher to reschedule class
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={4} display="flex" justifyContent="center">
          <Card sx={{ p:3, maxWidth:320, width:"100%", textAlign:"center", borderRadius:3, boxShadow:3, transition:"0.3s", "&:hover":{transform:"translateY(-5px)"}}}>
            <CardContent>
              <Box color="error.main" mb={2}>
                <PlayCircleIcon sx={{ fontSize:40 }} />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                Recorded Lectures
              </Typography>
              <Typography color="text.secondary">
                Watch previously recorded classes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={4} display="flex" justifyContent="center">
          <Card sx={{ p:3, maxWidth:320, width:"100%", textAlign:"center", borderRadius:3, boxShadow:3, transition:"0.3s", "&:hover":{transform:"translateY(-5px)"}}}>
            <CardContent>
              <Box color="error.main" mb={2}>
                <TrendingUpIcon sx={{ fontSize:40 }} />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                Progress
              </Typography>
              <Typography color="text.secondary">
                Monitor your learning progress
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Container>
  );
};

export default StudentDashboard;