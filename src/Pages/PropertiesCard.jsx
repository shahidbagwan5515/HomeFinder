import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";
import { Link } from "react-router-dom";
import useList from "../Config/useList";
import DetailsPro from "./DetailsPro";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

const ContainerCard = {
  width: "100%",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: {
    xs: "center",
    sm: "center",
    md: "space-between",
  },
  gap: 3,
};

const cardStyle = {
  width: {
    xs: "100%",
    sm: "98%",
    lg: "32%",
  },
  marginBlock: {
    xs: 2,
    sm: 4,
  },
  borderRadius: 4,
  overflow: "hidden",
  transition: "0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: 8,
  },
};
function PropertiesCard({ properties }) {
  return (
    <Box sx={ContainerCard}>
      {properties.map((property) => (
        <Card key={property.id} sx={cardStyle}>
          <Box sx={{ position: "relative" }}>
            <CardMedia
              component="img"
              height="230"
              image={property.image}
              alt={property.title}
              sx={{
                height: 230,
                backgroundRepeat: "no-repeat",
                // objectFit: "cover",
                backgroundColor: "#f5f5f5",
              }}
            />

            <Chip
              label={property.type}
              color={property.type === "For Sale" ? "primary" : "success"}
              sx={{
                position: "absolute",
                top: 15,
                left: 15,
                textTransform: "uppercase",
              }}
            />
          </Box>

          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              {property.title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              📍 {property.city} | {property.area}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              {property.bedrooms} BHK | {property.bathrooms} Bath |{" "}
              {property.sqft} sqft
            </Typography>

            <Typography fontWeight="bold" mt={2} fontSize={22}>
              Price :{" "}
              <span style={{ color: "green", fontWeight: "bold" }}>
                {property.price}
              </span>
            </Typography>

            <Button
              fullWidth
              variant="contained"
              component={Link}
              to={`/DetailsPro/${property.id}`}
              sx={{
                mt: 3,
                borderRadius: 3,
              }}
            >
              View Details
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default PropertiesCard;
