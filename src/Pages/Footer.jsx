import {
  Box,
  Container,
  Divider,
  Grid,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HomefinderLogo from "../assets/SidebarLogo.png";
const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Properties", path: "/properties" },
  { label: "Agents", path: "/agent" },
  { label: "Contact", path: "/contact" },
];

const services = [
  "Buy Property",
  "Rent Property",
  "Sell Property",
  "Property Management",
  "Investment Advice",
];

const socialLinks = [
  {
    icon: FacebookIcon,
    href: "https://www.facebook.com/shahid.bagwan.16547008",
  },
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/itz____shahid___143",
  },
  {
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/shahid-bagwan-25a94a409",
  },
  {
    icon: TwitterIcon,
    href: "https://twitter.com/your_twitter_username",
  },
];

const linkStyle = {
  color: "#cbd5e1",
  transition: "0.3s",
  "&:hover": {
    color: "#38bdf8",
    pl: 1,
  },
};

const socialButtonStyle = {
  width: 45,
  height: 45,
  color: "#fff",
  bgcolor: "rgba(255,255,255,.08)",
  transition: "0.3s",
  "&:hover": {
    bgcolor: "#38bdf8",
    transform: "translateY(-4px)",
  },
};

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#1e466d",
        color: "white",
        pt: { xs: 6, md: 8 },
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={{
            xs: 5,
            sm: 5,
            md: 8,
            lg: 15,
          }}
        >
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Stack direction="row" alignItems="center">
              <Box
                component={RouterLink}
                to="/"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <Box
                  component="img"
                  src={HomefinderLogo}
                  alt="HomeFinder Logo"
                  sx={{
                    width: {
                      xs: 240,
                      sm: 170,
                      md: 250,
                      lg: 320,
                    },
                    height: "auto",
                    objectFit: "contain",
                    transition: "0.3s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                />
              </Box>
            </Stack>

            <Typography
              sx={{
                color: "#cbd5e1",
                lineHeight: 1.8,
                maxWidth: 450,
              }}
            >
              Discover verified homes for buying, renting and investing.
              HomeFinder makes finding your dream property simple, secure and
              hassle-free.
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              mt={3}
              sx={{ mt: { xs: 2 }, mb: { xs: -3 } }}
            >
              {socialLinks.map(({ icon: Icon, href }) => (
                <IconButton
                  key={href}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={socialButtonStyle}
                >
                  <Icon />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid
            item
            xs={6}
            md={2}
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            <Typography variant="h6" fontWeight={700} mb={2}>
              Quick Links
            </Typography>

            <Stack spacing={1.5}>
              {quickLinks.map(({ label, path }) => (
                <Link
                  key={label}
                  component={RouterLink}
                  to={path}
                  underline="none"
                  sx={linkStyle}
                >
                  {label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid
            item
            xs={6}
            md={3}
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            <Typography variant="h6" fontWeight={700} mb={2}>
              Services
            </Typography>

            <Stack spacing={1.5}>
              {services.map((service) => (
                <Typography key={service} sx={linkStyle}>
                  {service}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight={700} mb={2}>
              Contact
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" spacing={2}>
                <LocationOnIcon sx={{ color: "#38bdf8" }} />
                <Typography color="#cbd5e1">Jalgaon, Maharashtra</Typography>
              </Stack>

              <Stack direction="row" spacing={2}>
                <PhoneIcon sx={{ color: "#38bdf8" }} />
                <Link href="tel:+917276337286" underline="none" color="#cbd5e1">
                  +91 7276337286
                </Link>
              </Stack>

              <Stack direction="row" spacing={2}>
                <EmailIcon sx={{ color: "#38bdf8" }} />
                <Link
                  href="mailto:info@homefinder.com"
                  underline="none"
                  color="#cbd5e1"
                >
                  info@homefinder.com
                </Link>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 5, borderColor: "rgba(255,255,255,.15)" }} />

        <Typography align="center" color="#94a3b8">
          © {new Date().getFullYear()} HomeFinder. All Rights Reserved.
          <br />
          Designed & Developed by <strong>Shahid Bagwan</strong>
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
