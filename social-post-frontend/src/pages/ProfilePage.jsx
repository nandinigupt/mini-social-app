import {
  Box,
  Avatar,
  Typography,
  Button,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
  Stack,
} from "@mui/material";
import { useState } from "react";

const LinkedInProfile = () => {
  const [tab, setTab] = useState(0);
  const [cover, setCover] = useState(null);
  const [profile, setProfile] = useState(null);

  return (
    <Box sx={{ bgcolor: "#f3f2ef", minHeight: "100vh", pb: 5 }}>
      
      {/* COVER IMAGE */}
      <Box sx={{ position: "relative" }}>
        <Box
          component="label"
          sx={{
            display: "block",
            height: { xs: 150, md: 250 },
            backgroundColor: "#ccc",
            backgroundImage: cover ? `url(${cover})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            cursor: "pointer",
          }}
        >
          <input
            hidden
            type="file"
            accept="image/*"
            onChange={(e) =>
              setCover(URL.createObjectURL(e.target.files[0]))
            }
          />
        </Box>

        {/* PROFILE IMAGE */}
        <Box
          sx={{
            position: "absolute",
            bottom: -50,
            left: { xs: "50%", md: 50 },
            transform: { xs: "translateX(-50%)", md: "none" },
          }}
        >
          <Avatar
            src={profile}
            sx={{
              width: 120,
              height: 120,
              border: "4px solid white",
              cursor: "pointer",
            }}
            component="label"
          >
            {!profile && "NG"}
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={(e) =>
                setProfile(URL.createObjectURL(e.target.files[0]))
              }
            />
          </Avatar>
        </Box>
      </Box>

      {/* PROFILE INFO */}
      <Box
        sx={{
          maxWidth: "900px",
          margin: "0 auto",
          mt: 8,
          px: 2,
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Nandini Gupta
        </Typography>

        <Typography color="text.secondary">
          @nandini_gupta
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Joined January 2025
        </Typography>

        {/* FOLLOWERS */}
        <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
          <Typography>
            <strong>120</strong> Followers
          </Typography>
          <Typography>
            <strong>80</strong> Following
          </Typography>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* TABS */}
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="My Posts" />
          <Tab label="Promotions" />
          <Tab label="Liked" />
          <Tab label="Commented" />
        </Tabs>

        <Divider sx={{ mb: 3 }} />

        {/* MY POSTS TAB */}
        {tab === 0 && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              {/* POST HEADER */}
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar>NG</Avatar>
                <Box>
                  <Typography fontWeight="bold">
                    Nandini Gupta
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    nandini@example.com
                  </Typography>
                </Box>
              </Stack>

              {/* DATE */}
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 1 }}
              >
                10 Feb 2026 • 10:45 AM
              </Typography>

              {/* POST CONTENT */}
              <Typography sx={{ mt: 2 }}>
                🚀 Excited to share that I am building a full-stack
                social media app using React, Node.js & MongoDB!
              </Typography>

              {/* OPTIONAL IMAGE */}
              <Box
                component="img"
                src="https://source.unsplash.com/800x400/?technology"
                alt="post"
                sx={{
                  width: "100%",
                  borderRadius: 2,
                  mt: 2,
                }}
              />

              {/* LIKE & COMMENT */}
              <Stack
                direction="row"
                spacing={3}
                sx={{ mt: 2 }}
              >
                <Typography>👍 45 Likes</Typography>
                <Typography>💬 12 Comments</Typography>
              </Stack>
            </CardContent>
          </Card>
        )}

        {/* OTHER TABS CONTENT */}
        {tab === 1 && (
          <Typography>Promotion posts will appear here.</Typography>
        )}
        {tab === 2 && (
          <Typography>Liked posts will appear here.</Typography>
        )}
        {tab === 3 && (
          <Typography>Commented posts will appear here.</Typography>
        )}
      </Box>
    </Box>
  );
};

export default LinkedInProfile;
