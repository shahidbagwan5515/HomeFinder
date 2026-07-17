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
            gap: {
              xs: 2,
              md: 2,
            },
            p: {
              xs: 1,
              sm: 2,
            },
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
                xs: 220,
                sm: 300,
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
                xs: 250,
                sm: 350,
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
              sm: 3,
              md: 5,
            },
          }}
        >
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              fontSize: {
                xs: 22, // mobile
                sm: 32,
                md: 42, // desktop
              },
              lineHeight: 1.2,
              color: "#111827",
              wordBreak: "break-word",
            }}
          >
            {property.title}
          </Typography>

          <Typography
            mt={{ xs: 1.5, md: 2 }}
            color="text.secondary"
            display="flex"
            alignItems="center"
            gap={1}
            sx={{
              fontSize: {
                xs: 14,
                sm: 16,
              },
              flexWrap: "wrap",
            }}
          >
            <LocationOn
              color="primary"
              sx={{
                fontSize: {
                  xs: 20,
                  sm: 24,
                },
              }}
            />
            {property.area}, {property.city}
          </Typography>

          <Typography
            mt={1}
            fontWeight={600}
            sx={{
              fontSize: {
                xs: 14,
                sm: 16,
              },
              lineHeight: 1.6,
            }}
          >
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
          <Grid container spacing={{ xs: 1, sm: 3 }}>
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
                    p: {
                      xs: 2,
                      sm: 3,
                    },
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
                      width: {
                        xs: 45,
                        sm: 55,
                      },
                      height: {
                        xs: 45,
                        sm: 55,
                      },
                      mx: "auto",
                      mb: 1,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "#eff6ff",
                      color: "#2563eb",

                      "& svg": {
                        fontSize: {
                          xs: 28,
                          sm: 36,
                        },
                      },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    fontWeight={700}
                    sx={{
                      fontSize: {
                        xs: 14,
                        sm: 16,
                      },
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    mt={1}
                    fontWeight={600}
                    sx={{
                      fontSize: {
                        xs: 16,
                        sm: 18,
                      },
                    }}
                  >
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
              p: {
                xs: 2,
                sm: 3,
                md: 4,
              },
              borderRadius: 4,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textAlign: "center",

              flexDirection: {
                xs: "column", // mobile
                sm: "row", // tablet + desktop
              },

              gap: {
                xs: 2,
                sm: 0,
              },
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: {
                    xs: "15px",
                    sm: "18px",
                  },
                }}
              >
                Property Type :{" "}
                <span style={{ color: "#1976D2", fontWeight: "800" }}>
                  {property.type.toUpperCase()}
                </span>
              </Typography>
            </Box>

            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h3"
                fontWeight={700}
                mt={{ xs: 0, sm: 2 }}
                color="primary"
                sx={{
                  fontSize: {
                    xs: "24px",
                    sm: "30px",
                    md: "36px",
                    lg: "42px",
                  },
                }}
              >
                ₹ {property.price}
              </Typography>

              <Button
                variant="contained"
                size="large"
                sx={{
                  mt: 2,
                  px: {
                    xs: 3,
                    sm: 5,
                  },
                  py: 1.2,
                  borderRadius: 3,
                  fontWeight: 700,
                  fontSize: {
                    xs: 14,
                    sm: 16,
                  },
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
