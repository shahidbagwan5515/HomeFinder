import { Link } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import EditIcon from "@mui/icons-material/Edit";
import HomeIcon from "@mui/icons-material/Home";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatIcon from "@mui/icons-material/Chat";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import VerifiedIcon from "@mui/icons-material/Verified";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

function ProfileUser() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Card
          sx={{
            height: 190,
            borderRadius: 5,
            overflow: "hidden",
            mb: 4,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              // background: "linear-gradient(135deg,#1565C0,#42A5F5)",
            }}
          />

          <CardContent
            sx={{
              mt: -4,
              p: { xs: 3, md: 5 },
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              alignItems={{ xs: "center", md: "flex-end" }}
              spacing={4}
            >
              {/* Profile Image */}
              <Box
                sx={{
                  position: "relative",
                }}
              >
                <Avatar
                  src="https://i.pravatar.cc/300?img=12"
                  sx={{
                    width: { xs: 130, md: 170 },
                    height: { xs: 130, md: 170 },
                    border: "6px solid white",
                    boxShadow: "0 12px 35px rgba(0,0,0,0.18)",
                    alignItems: "center",
                  }}
                />

                {/* Online Badge */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 12,
                    right: 12,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    bgcolor: "#22c55e",
                    border: "4px solid white",
                  }}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "start",
                }}
              >
                <Typography sx={{ fontSize: 22, fontWeight: "500" }}>
                  Guset User
                </Typography>

                <Typography variant="h6" sx={{ fontSize: 19 }}>
                  Mubai , Maharastra
                </Typography>
              </Box>
            </Stack>

            <Stack>
              <Button
                component={Link}
                to="/UploadProperty"
                variant="contained"
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
              >
                Upload Properties
                <VisuallyHiddenInput multiple />
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Card sx={{ borderRadius: 5, mt: 2 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="bold" mb={3}>
              Personal Information
            </Typography>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography color="text.secondary">Full Name</Typography>

                <Typography fontWeight="bold">Guest User</Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography color="text.secondary">Email</Typography>

                <Typography fontWeight="bold">guest@gmail.com</Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography color="text.secondary">Phone</Typography>

                <Typography fontWeight="bold">+91 98765 43210</Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography color="text.secondary">Account Type</Typography>

                <Typography fontWeight="bold">Buyer</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card
          sx={{
            mt: 4,
            borderRadius: 5,
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="bold" mb={3}>
              Recent Activity
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Box
                  sx={{
                    display: "inline-flex",
                    mt: 1,
                    px: 2,
                    py: 0.7,
                    borderRadius: 20,
                    bgcolor: "#eff6ff",
                    color: "#2563eb",
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Premium Property Buyer
                </Box>
                <Typography>🏠 Viewed Luxury Apartment in Mumbai</Typography>
                <Typography variant="body2" color="text.secondary">
                  2 hours ago
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography>❤️ Saved 3BHK Villa Property</Typography>

                <Typography variant="body2" color="text.secondary">
                  Yesterday
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography>💬 Started chat with Rahul Sharma</Typography>

                <Typography variant="body2" color="text.secondary">
                  3 days ago
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default ProfileUser;
