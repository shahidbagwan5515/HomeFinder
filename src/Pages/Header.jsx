import { Link } from "react-router-dom";
import { useState } from "react";
import "../Css-Page/App.css";

import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Box } from "@mui/material";

import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

import HomefinderLogo from "../assets/homefinder-logo.png";

function Header({ isOpen, setIsOpen }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("user"); // Agar login data save hai
    handleClose();
    window.location.href = "/";
  };
  return (
    <header className="header">
      <div className="logo">
        <div className="bars">
          <MenuOpenIcon
            className="menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
          />
        </div>

        <Box component={Link} to="/home" className="LogoName">
          <img src={HomefinderLogo} alt="HomeFinder" />
        </Box>
      </div>

      <nav className="nav-links">
        <Link to="/Home">Home</Link>
        <Link to="/Agent">Agent</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/ProfileUser">Profile</Link>
      </nav>

      {/* <div className="search-box">
        <TextField
          size="small"
          placeholder="Search properties..."
          className="header-search"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
            },
          }}
        />

        <Button
          variant="contained"
          startIcon={<SearchIcon />}
          className="search-btn-header"
          sx={{
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          }}
        ></Button>
      </div> */}
      <div className="authar-box">
        <Box
          onClick={handleClick}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
          }}
        >
          <Avatar src="/broken-image.jpg" className="avatar-icon" />
          <Typography variant="body2">Guest</Typography>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          PaperProps={{
            elevation: 3,
            sx: {
              mt: 1,
              borderRadius: 2,
              minWidth: 170,
            },
          }}
        >
          <MenuItem component={Link} to="/ProfileUser" onClick={handleClose}>
            <AccountCircleOutlinedIcon sx={{ mr: 1, color: "#1976d2" }} />
            Profile
          </MenuItem>

          <MenuItem onClick={handleLogout}>
            <LogoutIcon sx={{ mr: 1, color: "red" }} />
            Logout
          </MenuItem>
        </Menu>
      </div>
    </header>
  );
}

export default Header;
