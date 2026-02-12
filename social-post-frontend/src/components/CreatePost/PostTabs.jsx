import { Box, Typography } from "@mui/material";
import { ovalStyle } from "../../styles/oval";

const PostTabs = ({ setMode }) => {
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Box sx={{ ...ovalStyle }} onClick={() => setMode("post")}>
        All Posts
      </Box>
      <Box sx={{ ...ovalStyle }} onClick={() => setMode("promotion")}>
        Promotions
      </Box>
    </Box>
  );
};

export default PostTabs;
