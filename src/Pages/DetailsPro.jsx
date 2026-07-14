import React from "react";
import { useParams } from "react-router-dom";
import { Button } from "@mui/material";
import {
  Typography,
  CardMedia,
  Container,
  Paper,
  Box,
  Grid,
} from "@mui/material";
import {
  LocationOn,
  Bed,
  Bathtub,
  SquareFoot,
  HomeWork,
} from "@mui/icons-material";
import useList from "../Config/useList";

function DetailsPro() {
  const { id } = useParams();
  const { properties } = useList();

  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5" color="error">
          Property Not Found
        </Typography>
      </Container>
    );
  }

  const mapLocation = `${property.area}, ${property.city}`;

  return (
    <Container maxWidth="xl" sx={{ mt: 5, mb: 5 }}>
      <Paper
        elevation={5}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        {/* Top Image + Map Section */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            gap: 2,
            p: 2,
          }}
        >
          {/* Property Image */}
          <CardMedia
            component="img"
            image={property.image}
            alt={property.title}
            sx={{
              width: {
                xs: "100%",
                md: "65%",
              },
              height: {
                xs: 250,
                md: 500,
              },
              objectFit: "cover",
              borderRadius: 3,
            }}
          />

          {/* Google Map */}
          <Box
            component="iframe"
            src={`https://www.google.com/maps?q=${mapLocation}&output=embed`}
            loading="lazy"
            sx={{
              width: {
                xs: "100%",
                md: "35%",
              },
              height: {
                xs: 300,
                md: 500,
              },
              border: "1px solid #ddd",
              borderRadius: 3,
            }}
          />
        </Box>

        {/* Property Header */}
        <Box
          sx={{
            p: {
              xs: 2,
              md: 5,
            },
          }}
        >
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              fontSize: {
                xs: 28,
                md: 42,
              },
              color: "#111827",
            }}
          >
            {property.title}
          </Typography>

          <Typography
            mt={2}
            color="text.secondary"
            display="flex"
            alignItems="center"
            gap={1}
          >
            <LocationOn color="primary" />
            {property.area}, {property.city}
          </Typography>

          <Typography mt={1} fontWeight={600}>
            {property.bedrooms} BHK | {property.bathrooms} Bathrooms |{" "}
            {property.sqft} sqft
          </Typography>
        </Box>

        {/* Details Section */}
        <Box
          sx={{
            p: {
              xs: 2,
              md: 5,
            },
            bgcolor: "#f8fafc",
          }}
        >
          {/* Feature Cards */}
          <Grid container spacing={3}>
            {[
              {
                icon: <Bed fontSize="large" />,
                title: "Bedrooms",
                value: `${property.bedrooms} BHK`,
              },
              {
                icon: <Bathtub fontSize="large" />,
                title: "Bathrooms",
                value: property.bathrooms,
              },
              {
                icon: <SquareFoot fontSize="large" />,
                title: "Area",
                value: `${property.sqft} sqft`,
              },
            ].map((item, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <Paper
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    textAlign: "center",
                    border: "1px solid #e5e7eb",
                    transition: "0.3s",

                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 12px 30px rgba(0,0,0,.08)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      mx: "auto",
                      mb: 1,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "#eff6ff",
                      color: "#2563eb",
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography fontWeight={700}>{item.title}</Typography>

                  <Typography mt={1} fontSize={18} fontWeight={600}>
                    {item.value}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Property Type */}
          <Paper
            sx={{
              mt: 4,
              p: 4,
              borderRadius: 4,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6">
                {/* <HomeWork color="primary" fontSize="large" /> */}
                Property Type :{" "}
                <span style={{ color: "#1976D2", fontWeight: "800" }}>
                  {" "}
                  {property.type.toUpperCase()}
                </span>
              </Typography>
            </Box>

            <Box>
              <Typography variant="h3" fontWeight={700} mt={2} color="primary">
                ₹ {property.price}
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  mt: 3,
                  px: 5,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: 700,
                  fontSize: 16,
                  textTransform: "none",
                  bgcolor: "#2563eb",
                  "&:hover": {
                    bgcolor: "#1d4ed8",
                  },
                }}
                onClick={() => {
                  console.log("Booking for:", property.id);
                }}
              >
                Book Now
              </Button>
            </Box>
          </Paper>
        </Box>
      </Paper>
    </Container>
  );
}

export default DetailsPro;
