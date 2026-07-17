import { Link } from "react-router-dom";
import "../Css-Page/App.css";

import { Box, Avatar, Typography } from "@mui/material";

import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import HomeIcon from "@mui/icons-material/Home";
import ApartmentIcon from "@mui/icons-material/Apartment";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonIcon from "@mui/icons-material/Person";
import RealEstateAgentIcon from "@mui/icons-material/RealEstateAgent";
import SidebarLogo from "../assets/SidebarLogo.png";

function Sidbar({ isOpen, setIsOpen }) {
  return (
    <div className={`sidebar ${isOpen ? "active" : ""}`}>
      <CloseIcon className="close-sidebar" onClick={() => setIsOpen(false)} />

      <Box
        component={Link}
        to="/home"
        className="sidebar-top"
        onClick={() => setIsOpen(false)}
      >
        <img src={SidebarLogo} alt="SidebarLogo" />
      </Box>

      <ul>
        <li>
          <Link to="/Home" onClick={() => setIsOpen(false)}>
            <HomeIcon sx={{ mr: 1 }} />
            Home
          </Link>
        </li>

        <li>
          <Link to="/Agent" onClick={() => setIsOpen(false)}>
            <RealEstateAgentIcon sx={{ mr: 1 }} />
            Agent
          </Link>
        </li>

        <li>
          <Link to="/About" onClick={() => setIsOpen(false)}>
            <InfoIcon sx={{ mr: 1 }} />
            About
          </Link>
        </li>

        <li>
          <Link to="/Contact" onClick={() => setIsOpen(false)}>
            <ContactMailIcon sx={{ mr: 1 }} />
            Contact
          </Link>
        </li>
      </ul>

      {/* Bottom User Profile */}
      <div className="sidebar-footer">
        <Box
          className="sidebar-user"
          component={Link}
          to="/ProfileUser"
          onClick={() => setIsOpen(false)}
          sx={{
            textDecoration: "none",
            color: "inherit",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar src="/broken-image.jpg" />

          <Typography variant="subtitle1">Guest</Typography>
        </Box>
        <IconButton
          component={Link}
          to="/"
          sx={{ ml: 4, color: "white" }}
          onClick={() => setIsOpen(false)}
        >
          <LoginIcon />
        </IconButton>
      </div>
    </div>
  );
}

export default Sidbar;
