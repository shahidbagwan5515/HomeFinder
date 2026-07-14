import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function Contact() {
  return (
    <Box sx={{ bgcolor: "#f5f7fa", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg,#1976d2,#42a5f5)",
          color: "#fff",
          py: 10,
          textAlign: "center",
        }}
      >
        <Container>
          <Typography variant="h3" fontWeight="bold">
            Contact Us
          </Typography>

          <Typography mt={2} sx={{ maxWidth: 700, mx: "auto" }}>
            We'd love to hear from you. Whether you're looking to buy, rent, or
            have any questions, our team is ready to help.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={3}>
              <Card elevation={3}>
                <CardContent>
                  <EmailIcon color="primary" sx={{ fontSize: 40 }} />
                  <Typography variant="h6" mt={2}>
                    Email
                  </Typography>
                  <Typography color="text.secondary">
                    support@homefinder.com
                  </Typography>
                </CardContent>
              </Card>

              <Card elevation={3}>
                <CardContent>
                  <PhoneIcon color="primary" sx={{ fontSize: 40 }} />
                  <Typography variant="h6" mt={2}>
                    Phone
                  </Typography>
                  <Typography color="text.secondary">
                    +91 98765 43210
                  </Typography>
                </CardContent>
              </Card>

              <Card elevation={3}>
                <CardContent>
                  <LocationOnIcon color="primary" sx={{ fontSize: 40 }} />
                  <Typography variant="h6" mt={2}>
                    Address
                  </Typography>
                  <Typography color="text.secondary">
                    Mumbai, Maharashtra, India
                  </Typography>
                </CardContent>
              </Card>

              <Card elevation={3}>
                <CardContent>
                  <AccessTimeIcon color="primary" sx={{ fontSize: 40 }} />
                  <Typography variant="h6" mt={2}>
                    Office Hours
                  </Typography>
                  <Typography color="text.secondary">
                    Mon - Sat : 9:00 AM - 7:00 PM
                  </Typography>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card elevation={3}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" fontWeight="bold" mb={3}>
                  Send us a Message
                </Typography>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Full Name" variant="outlined" />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      variant="outlined"
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Subject" variant="outlined" />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={6}
                      variant="outlined"
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        px: 5,
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: "none",
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Contact;
