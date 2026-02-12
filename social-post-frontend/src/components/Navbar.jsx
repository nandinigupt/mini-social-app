import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState("");

  const handleProfileMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    console.log("Searching:", e.target.value);
  };

  return (
    <>
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Social</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {/* STAR OVAL */}
            <Box
              sx={{
                px: 2,
                py: 0.5,
                borderRadius: "20px",
                backgroundColor: "#f5f5f5",
                fontWeight: "bold",
              }}
            >
              ⭐ 50,000
            </Box>

            {/* NOTIFICATION */}
            <IconButton onClick={() => navigate("/notifications")}>
              <Badge badgeContent={2} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* PROFILE */}
            <IconButton onClick={handleProfileMenu}>
              <Avatar />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={() => navigate("/profile")}>
                My Profile
              </MenuItem>
              <MenuItem>Settings</MenuItem>
              <MenuItem onClick={() => alert("Logged out")}>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>

        {/* SEARCH BAR */}
        <Box sx={{ p: 2, display: "flex", gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Search promotions, users, posts..."
            value={search}
            onChange={handleSearch}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <IconButton onClick={() => navigate("/profilepage")}>
            <Avatar />
          </IconButton>
        </Box>
      </AppBar>
    </>
  );
};

export default Navbar;
