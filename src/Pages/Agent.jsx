import React from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Rating,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";

import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import VerifiedIcon from "@mui/icons-material/Verified";
import SearchIcon from "@mui/icons-material/Search";
import ChatIcon from "@mui/icons-material/Chat";
import useList from "../Config/useList";

function Ajant() {
  const { agents, setAgents } = useList();

  return (
    <Box sx={{ bgcolor: "#f4f7fb", minHeight: "100vh", pb: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg,#1565C0 0%,#42A5F5 100%)",
          color: "#fff",
          py: 10,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight="bold">
            Meet Our Professional Agents
          </Typography>

          <Typography mt={2} sx={{ opacity: 0.9 }}>
            Trusted real estate experts ready to help you buy, sell and rent
            your dream property.
          </Typography>

          <TextField
            fullWidth
            placeholder="Search by Agent Name or City..."
            sx={{
              mt: 5,
              bgcolor: "#fff",
              borderRadius: 3,
            }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            }}
          />
        </Container>
      </Box>

      <Container maxWidth="100%" sx={{ mt: 8 }}>
        <Grid container spacing={4}>
          {agents.map((agent) => (
            <Grid key={agent.id} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card
                sx={{
                  borderRadius: 5,
                  overflow: "hidden",
                  transition: ".35s",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 25px 45px rgba(0,0,0,.15)",
                  },
                }}
              >
                {/* Header */}
                <Box
                  sx={{
                    height: 50,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />

                <CardContent
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    textAlign: "start",
                    mt: -7,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      src={agent.image}
                      sx={{
                        width: 60,
                        height: 60,
                        mx: "auto",
                        border: "4px solid white",
                      }}
                    />
                    <Box>
                      {" "}
                      <Typography>{agent.name}</Typography>{" "}
                      <Typography>{agent.role}</Typography>{" "}
                      <Typography>
                        <strong>Experience:</strong> {agent.experience}
                      </Typography>{" "}
                    </Box>
                  </Box>

                  <Box>
                    <IconButton
                      component={Link}
                      to="/ChatAgent"
                      state={{ agent }}
                    >
                      <ChatIcon color="primary" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Ajant;
