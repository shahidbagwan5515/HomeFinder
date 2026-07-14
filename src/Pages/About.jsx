import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import { Link } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import VerifiedIcon from "@mui/icons-material/Verified";
import SearchIcon from "@mui/icons-material/Search";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import VisibilityIcon from "@mui/icons-material/Visibility";
import home from "../Pages/Home";
import useList from "../Config/useList";

const AboutContStyle = {
  marginTop: 52,
};

function About() {
  const { properties } = useList();

  const totalProperties = properties.length;
  const totalCities = [...new Set(properties.map((p) => p.city))].length;
  const rentProperties = properties.filter((p) => p.type === "rent").length;
  const buyProperties = properties.filter((p) => p.type === "buy").length;

  const features = [
    {
      icon: <VerifiedIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Verified Properties",
      desc: "Every listing is carefully verified to provide a secure and trusted experience.",
    },
    {
      icon: <SearchIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Easy Search",
      desc: "Quickly search homes using filters like city, budget, property type and more.",
    },
    {
      icon: <HomeIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Wide Selection",
      desc: "Explore apartments, villas, flats and commercial properties across multiple cities.",
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "24/7 Support",
      desc: "Our support team is always available to help you throughout your property journey.",
    },
  ];

  return (
    <Box bgcolor="#f5f7fa">
      {/* Hero */}
      <Box
        sx={{
          height: { xs: 350, md: 500 },
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.65)),url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          px: 2,
        }}
      >
        <Box maxWidth={700}>
          <Typography
            variant="h2"
            fontWeight="bold"
            sx={{ fontSize: { xs: "2.2rem", md: "4rem" } }}
          >
            Welcome to HomeFinder
          </Typography>

          <Typography mt={3} fontSize={18}>
            Buy, Rent and Discover verified properties with confidence.
            HomeFinder helps you find your dream home faster and easier.
          </Typography>

          <Button
            component={Link}
            variant="contained"
            size="large"
            to="/home"
            sx={{ mt: 4, borderRadius: 10 }}
          >
            Explore Properties
          </Button>
        </Box>
      </Box>

      <Container maxWidth="100%" style={AboutContStyle}>
        {/* About */}
        <Grid
          container
          spacing={6}
          py={10}
          alignItems="center"
          sx={{
            background: "linear-gradient(135deg, #f8fafc, #ffffff)",
            borderRadius: 4,
            px: { xs: 2, md: 6 },
          }}
        >
          {/* Image Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 5,
                boxShadow: "0 20px 45px rgba(0,0,0,0.15)",
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900"
                alt="Modern Home"
                sx={{
                  width: "100%",
                  height: { xs: 300, md: 550 },
                  display: "block",
                  transition: "0.5s",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  bottom: 20,
                  left: 20,
                  background: "rgba(255,255,255,0.9)",
                  px: 3,
                  py: 1.5,
                  borderRadius: 3,
                  backdropFilter: "blur(10px)",
                }}
              >
                <Typography fontWeight="bold" color="primary">
                  Trusted Real Estate Platform
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Content Section */}

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="overline"
              color="primary"
              fontWeight="bold"
              letterSpacing={2}
            >
              ABOUT US
            </Typography>

            <Typography
              variant="h3"
              fontWeight={800}
              mt={1}
              mb={3}
              sx={{
                fontSize: {
                  xs: "2rem",
                  md: "3rem",
                },
              }}
            >
              Find Your Perfect Home With{" "}
              <span style={{ color: "#1976d2" }}>HomeFinder</span>
            </Typography>

            <Typography
              color="text.secondary"
              lineHeight={1.9}
              fontSize="1.05rem"
              sx={{ mt: 5 }}
            >
              HomeFinder is a modern real estate platform designed to make
              property searching simple, transparent, and reliable. We connect
              buyers and renters with verified properties and accurate
              information.
            </Typography>

            <Typography
              mt={3}
              color="text.secondary"
              lineHeight={1.9}
              fontSize="1.05rem"
            >
              From comfortable apartments to luxury villas and investment
              opportunities, HomeFinder provides smart tools and trusted
              listings to help you make confident real estate decisions.
            </Typography>

            <Grid container spacing={3} sx={{ mt: 12 }}>
              <Grid size={{ xs: 6 }}>
                <Typography variant="h4" fontWeight="bold" color="primary">
                  500+
                </Typography>
                <Typography color="text.secondary">
                  Verified Properties
                </Typography>
              </Grid>

              <Grid size={{ xs: 6 }}>
                <Typography variant="h4" fontWeight="bold" color="primary">
                  1000+
                </Typography>
                <Typography color="text.secondary">Happy Customers</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* Features */}
        <Typography
          variant="h3"
          gutterBottom
          fontWeight="bold"
          sx={{ mt: 7, mb: 4, textAlign: "center" }}
        >
          Why Choose HomeFinder?
        </Typography>

        <Grid container spacing={3} py={5} sx={{ mb: 5 }}>
          {features.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  textAlign: "center",
                  p: 3,
                  height: "100%",
                  transition: ".3s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardContent>
                  {item.icon}

                  <Typography variant="h6" mt={2} mb={2} fontWeight="bold">
                    {item.title}
                  </Typography>

                  <Typography color="text.secondary">{item.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Stats */}
        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{ mt: 5, mb: 4, textAlign: "center" }}
        >
          Our Statistics
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2, mb: 4, textAlign: "center" }}>
          {[
            {
              title: totalProperties,
              label: "Properties",
            },
            {
              title: totalCities,
              label: "Cities",
            },
            {
              title: rentProperties,
              label: "Rent Listings",
            },
            {
              title: buyProperties,
              label: "Buy Listings",
            },
          ].map((item, index) => (
            <Grid size={{ xs: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  textAlign: "center",
                  py: 4,
                }}
              >
                <Typography variant="h3" color="primary" fontWeight="bold">
                  {item.title}
                </Typography>

                <Typography mt={1}>{item.label}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Mission & Vision */}
        <Grid container spacing={4} py={8} sx={{ mt: 5, mb: 4 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ p: 3, height: "100%" }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <EmojiEventsIcon color="primary" sx={{ fontSize: 40 }} />
                <Typography variant="h4" fontWeight="bold">
                  Our Mission
                </Typography>
              </Stack>

              <Typography mt={3} color="text.secondary" lineHeight={2}>
                To simplify the real estate experience by offering verified
                listings, transparent information and an easy-to-use platform
                for buyers, renters and sellers.
              </Typography>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ p: 3, height: "100%" }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <VisibilityIcon color="primary" sx={{ fontSize: 40 }} />
                <Typography variant="h4" fontWeight="bold">
                  Our Vision
                </Typography>
              </Stack>

              <Typography mt={3} color="text.secondary" lineHeight={2}>
                To become India's most trusted property platform where finding
                the perfect home is fast, secure and enjoyable for everyone.
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* CTA */}
        <Box
          sx={{
            py: 8,
            mb: 6,
            borderRadius: 4,
            textAlign: "center",
            background: "linear-gradient(135deg,#1976d2,#42a5f5)",
            color: "#fff",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Ready to Find Your Dream Home?
          </Typography>

          <Typography mt={2} mb={4}>
            Explore verified properties across multiple cities and discover your
            perfect home today.
          </Typography>

          <Button
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "#fff",
              color: "#1976d2",
              "&:hover": {
                bgcolor: "#f3f3f3",
              },
            }}
          >
            Browse Properties
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default About;
