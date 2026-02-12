import { Box } from "@mui/material";

const oval = {
  px: 2,
  py: 0.5,
  borderRadius: "20px",
  border: "1px solid #ddd",
  cursor: "pointer",
  fontSize: "14px",
};

const PostTypeToggle = ({ active, setActive }) => {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Box
        sx={{
          ...oval,
          backgroundColor: active === "post" ? "#000" : "#fff",
          color: active === "post" ? "#fff" : "#000",
        }}
        onClick={() => setActive("post")}
      >
        All Posts
      </Box>

      <Box
        sx={{
          ...oval,
          backgroundColor: active === "promotion" ? "#000" : "#fff",
          color: active === "promotion" ? "#fff" : "#000",
        }}
        onClick={() => setActive("promotion")}
      >
        Promotions
      </Box>
    </Box>
  );
};

export default PostTypeToggle;
