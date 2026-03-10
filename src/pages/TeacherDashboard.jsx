import React from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import PeopleIcon from "@mui/icons-material/People";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import UpdateIcon from "@mui/icons-material/Update";

const TeacherDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
      >
        Teacher Dashboard
      </Typography>

      <Grid container spacing={4} mt={2} justifyContent="center">

        <Grid item xs={12} sm={6} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              width: "100%",
              maxWidth: 320,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <EventIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Schedule Class
              </Typography>

              <Typography color="text.secondary">
                Create and manage upcoming classes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              width: "100%",
              maxWidth: 320,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <PeopleIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Students List
              </Typography>

              <Typography color="text.secondary">
                View and manage all students
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              width: "100%",
              maxWidth: 320,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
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
                Track student attendance records
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6} lg={3} display="flex" justifyContent="center">
          <Card
            sx={{
              p: 3,
              width: "100%",
              maxWidth: 320,
              textAlign: "center",
              borderRadius: 3,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)" }
            }}
          >
            <CardContent>
              <Box color="error.main" mb={2}>
                <UpdateIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h6" fontWeight="bold">
                Reschedule Requests
              </Typography>

              <Typography color="text.secondary">
                Review student reschedule requests
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Container>
  );
};

export default TeacherDashboard;