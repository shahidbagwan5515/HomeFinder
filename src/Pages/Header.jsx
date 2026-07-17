import { Link } from "react-router-dom";
import "../Css-Page/App.css";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import SearchIcon from "@mui/icons-material/Search";
import { Box } from "@mui/material";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import HomefinderLogo from "../assets/homefinder-logo.png";
function Header({ isOpen, setIsOpen }) {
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
          component={Link}
          to="/ProfileUser"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <Avatar src="/broken-image.jpg" className="avatar-icon" />
          <Typography variant="body2">Guest</Typography>
        </Box>
      </div>
    </header>
  );
}

export default Header;
