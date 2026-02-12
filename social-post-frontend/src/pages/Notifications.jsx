import { Box, Typography, Button, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    "Manisha liked your post",
    "Ajay commented on your post",
  ]);

  return (
    <Box sx={{ p: 2 }}>
      <IconButton onClick={() => navigate(-1)}>
        <ArrowBackIcon />
      </IconButton>

      <Typography variant="h6" sx={{ mt: 1 }}>
        Notifications
      </Typography>

      {notifications.map((note, index) => (
        <Box
          key={index}
          sx={{
            mt: 2,
            p: 2,
            borderRadius: 2,
            backgroundColor: "#f5f5f5",
          }}
        >
          {note}
        </Box>
      ))}

      {notifications.length > 0 && (
        <Button
          fullWidth
          sx={{ mt: 3 }}
          variant="contained"
          color="error"
          onClick={() => setNotifications([])}
        >
          Clear All
        </Button>
      )}
    </Box>
  );
};

export default Notifications;
