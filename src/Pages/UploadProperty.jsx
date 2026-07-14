import React, { useState } from "react";

import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";

import {
  CloudUpload,
  Delete,
  AddPhotoAlternate,
  LocationOn,
  Home,
  Person,
} from "@mui/icons-material";

function UploadProperty() {
  const [images, setImages] = useState([]);
  const [amenities, setAmenities] = useState([]);

  const [property, setProperty] = useState({
    type: "sale",
    title: "",
    category: "",
    price: "",
    city: "",
    location: "",
    address: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    furnishing: "",
    owner: "",
    phone: "",
    description: "",
  });

  const changeHandler = (e) => {
    setProperty({
      ...property,
      [e.target.name]: e.target.value,
    });
  };

  const uploadImages = (e) => {
    const files = [...e.target.files];

    const data = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages([...images, ...data]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const addAmenity = (e) => {
    if (e.key === "Enter" && e.target.value) {
      setAmenities([...amenities, e.target.value]);

      e.target.value = "";
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",

        background: "linear-gradient(135deg,#eef2ff,#f8fafc)",

        p: {
          xs: 2,
          md: 4,
        },
      }}
    >
      <Paper
        sx={{
          maxWidth: 1500,
          mx: "auto",

          borderRadius: 5,

          overflow: "hidden",

          boxShadow: "0 25px 60px rgba(0,0,0,.12)",
        }}
      >
        {/* HEADER */}

        <Box
          sx={{
            p: 5,

            color: "#000000",

            // background: "linear-gradient(135deg,#1e3a8a,#2563eb,#38bdf8)",
          }}
        >
          <Typography variant="h3" fontWeight="900">
            🏡 List Your Property
          </Typography>

          <Typography
            sx={{
              mt: 1,
              opacity: 0.9,
            }}
          >
            Reach thousands of verified buyers and tenants
          </Typography>
        </Box>

        <Box p={{ xs: 2, md: 5 }}>
          <Grid container spacing={4}>
            {/* FORM */}

            <Grid item xs={12} lg={8}>
              <Section
                title="🏠 Property Information"
                subtitle="Enter your property basic details"
              >
                <Grid container spacing={2}>
                  <Input
                    label="Property Title"
                    name="title"
                    property={property}
                    change={changeHandler}
                  />

                  <TextField
                    sx={inputStyle}
                    select
                    fullWidth
                    label="Property Type"
                    name="type"
                    value={property.type}
                    onChange={changeHandler}
                  >
                    <MenuItem value="sale">For Sale</MenuItem>

                    <MenuItem value="rent">For Rent</MenuItem>
                  </TextField>

                  <Input
                    label="Category"
                    name="category"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Expected Price"
                    name="price"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Built Area sq.ft"
                    name="area"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Bedrooms"
                    name="bedrooms"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Bathrooms"
                    name="bathrooms"
                    property={property}
                    change={changeHandler}
                  />
                </Grid>
              </Section>

              <Section
                title="📍 Location Details"
                subtitle="Where is your property located"
              >
                <Grid container spacing={2}>
                  <Input
                    label="City"
                    name="city"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Area / Locality"
                    name="location"
                    property={property}
                    change={changeHandler}
                  />

                  <TextField
                    sx={inputStyle}
                    fullWidth
                    multiline
                    rows={3}
                    label="Complete Address"
                    name="address"
                    onChange={changeHandler}
                  />
                </Grid>
              </Section>

              <Section title="✨ Amenities" subtitle="Add property facilities">
                <TextField
                  sx={inputStyle}
                  fullWidth
                  label="Type amenity and press Enter"
                  onKeyDown={addAmenity}
                />

                <Box mt={2}>
                  {amenities.map((item, index) => (
                    <Chip
                      key={index}
                      label={item}
                      sx={{
                        mr: 1,
                        mb: 1,
                        borderRadius: 2,
                      }}
                    />
                  ))}
                </Box>
              </Section>

              <Section title="👤 Owner Details" subtitle="Contact information">
                <Grid container spacing={2}>
                  <Input
                    label="Owner Name"
                    name="owner"
                    property={property}
                    change={changeHandler}
                  />

                  <Input
                    label="Mobile Number"
                    name="phone"
                    property={property}
                    change={changeHandler}
                  />
                </Grid>
              </Section>

              <Section
                title="📝 Description"
                subtitle="Tell buyers about your property"
              >
                <TextField
                  sx={inputStyle}
                  fullWidth
                  multiline
                  rows={5}
                  label="Property Description"
                  name="description"
                  onChange={changeHandler}
                />
              </Section>
            </Grid>

            {/* IMAGE PANEL */}

            <Grid item xs={12} lg={4}>
              <Paper
                sx={{
                  p: 3,

                  borderRadius: 5,

                  position: "sticky",

                  top: 20,
                }}
              >
                <Typography fontSize={22} fontWeight={800}>
                  Property Photos
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box
                  sx={{
                    height: 250,

                    borderRadius: 4,

                    border: "2px dashed #60a5fa",

                    background: "linear-gradient(135deg,#eff6ff,#f0f9ff)",

                    display: "flex",

                    flexDirection: "column",

                    alignItems: "center",

                    justifyContent: "center",
                  }}
                >
                  <AddPhotoAlternate
                    sx={{
                      fontSize: 65,

                      color: "#2563eb",
                    }}
                  />

                  <Typography fontWeight={700}>
                    Upload Property Images
                  </Typography>

                  <Button
                    component="label"
                    variant="contained"
                    startIcon={<CloudUpload />}
                    sx={{
                      mt: 2,

                      borderRadius: 3,
                    }}
                  >
                    Choose Files
                    <input
                      hidden
                      multiple
                      type="file"
                      accept="image/*"
                      onChange={uploadImages}
                    />
                  </Button>
                </Box>

                <Grid container spacing={1} mt={2}>
                  {images.map((img, index) => (
                    <Grid item xs={6} key={index}>
                      <Box
                        sx={{
                          position: "relative",
                        }}
                      >
                        <img
                          src={img.preview}
                          width="100%"
                          height="120"
                          style={{
                            objectFit: "cover",

                            borderRadius: 12,
                          }}
                        />

                        <IconButton
                          onClick={() => removeImage(index)}
                          sx={{
                            position: "absolute",

                            right: 5,

                            top: 5,

                            background: "#fff",
                          }}
                        >
                          <Delete color="error" />
                        </IconButton>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 4,

                    py: 1.8,

                    borderRadius: 4,

                    fontWeight: 800,

                    fontSize: 16,

                    background: "linear-gradient(90deg,#2563eb,#06b6d4)",
                  }}
                >
                  🚀 Publish Property
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        mb: 4,

        p: 3,

        background: "#fff",

        borderRadius: 4,

        border: "1px solid #e5e7eb",

        transition: 0.3,

        "&:hover": {
          boxShadow: "0 10px 30px rgba(0,0,0,.06)",
        },
      }}
    >
      <Typography fontSize={22} fontWeight={800}>
        {title}
      </Typography>

      <Typography color="gray" fontSize={14} mb={3}>
        {subtitle}
      </Typography>

      {children}
    </Box>
  );
}

function Input({ label, name, property, change }) {
  return (
    <TextField
      sx={inputStyle}
      fullWidth
      label={label}
      name={name}
      value={property[name]}
      onChange={change}
    />
  );
}

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 3,

    background: "#f9fafb",

    "&:hover fieldset": {
      borderColor: "#2563eb",
    },

    "&.Mui-focused fieldset": {
      borderWidth: 2,
    },
  },
};

export default UploadProperty;
