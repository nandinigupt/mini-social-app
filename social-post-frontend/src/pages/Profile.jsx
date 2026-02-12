import {
  Box,
  Avatar,
  Typography,
  Paper,
  Divider,
  IconButton,
  Stack,
  Button,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const ProfilePage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        py: 4,
        px: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: "900px", // Full width feel on desktop
          p: 4,
          borderRadius: 3,
        }}
      >
        {/* PROFILE ICON */}
        <Box sx={{ textAlign: "center" }}>
          <Avatar
            sx={{
              width: 120,
              height: 120,
              margin: "0 auto",
              fontSize: 40,
            }}
          >
            NG
          </Avatar>

          {/* NAME */}
          <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
            Nandini Gupta
          </Typography>

          {/* USERNAME */}
          <Typography variant="body2" color="text.secondary">
            @nandini_gupta
          </Typography>

          {/* SOCIAL ICONS */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ mt: 2 }}
          >
            <IconButton>
              <FacebookIcon />
            </IconButton>
            <IconButton>
              <InstagramIcon />
            </IconButton>
            <IconButton>
              <TwitterIcon />
            </IconButton>
            <IconButton>
              <LinkedInIcon />
            </IconButton>
          </Stack>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* PROFILE DETAILS */}
        <Stack spacing={2}>
          <Typography><strong>Email:</strong> nandini@example.com</Typography>
          <Typography><strong>Country:</strong> India</Typography>
          <Typography><strong>WhatsApp:</strong> +91 9876543210</Typography>
          <Typography><strong>Date of Birth:</strong> 12 Jan 2003</Typography>
          <Typography><strong>Gender:</strong> Female</Typography>
          <Typography><strong>Address:</strong> Delhi, India</Typography>
          <Typography><strong>Member Since:</strong> Jan 2025</Typography>
          <Typography><strong>KYC Status:</strong> Verified ✅</Typography>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* ACTION BUTTONS */}
        <Stack spacing={2}>
          <Button variant="outlined">Change Password</Button>
          <Button variant="outlined">Add Social Media Handle</Button>
          <Button variant="contained" color="error">
            Delete Account
          </Button>
          <Button variant="contained" color="secondary">
            Logout
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default ProfilePage;
