import { Box } from "@mui/material";
import { useState } from "react";

const oval = {
  px: 2,
  py: 0.5,
  borderRadius: "20px",
  border: "1px solid #ddd",
  cursor: "pointer",
  fontSize: "14px",
};

const FeedFilters = ({ type, onFilterChange = () => {} }) => {

  const [selected, setSelected] = useState("All Post");

  const handleClick = (value) => {
  setSelected(value);
  if (onFilterChange) {
    onFilterChange(value);
  }
};

  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        px: 2,
        flexWrap: "wrap",
      }}
    >
      {type === "post" && (
        <>
          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "All Post" ? "#1976d2" : "transparent",
              color: selected === "All Post" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("All Post")}
          >
            All Post
          </Box>

          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "For You" ? "#1976d2" : "transparent",
              color: selected === "For You" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("For You")}
          >
            For You
          </Box>

          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "Most Liked" ? "#1976d2" : "transparent",
              color: selected === "Most Liked" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("Most Liked")}
          >
            Most Liked
          </Box>

          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "Most Commented" ? "#1976d2" : "transparent",
              color: selected === "Most Commented" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("Most Commented")}
          >
            Most Commented
          </Box>
        </>
      )}

      {type === "promotion" && (
        <>
          <Box
            sx={{
              ...oval,
              backgroundColor: selected === "All" ? "#1976d2" : "transparent",
              color: selected === "All" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("All")}
          >
            All
          </Box>

          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "Refer & Earn" ? "#1976d2" : "transparent",
              color: selected === "Refer & Earn" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("Refer & Earn")}
          >
            Refer & Earn
          </Box>

          <Box
            sx={{
              ...oval,
              backgroundColor:
                selected === "Crypto" ? "#1976d2" : "transparent",
              color: selected === "Crypto" ? "#fff" : "#000",
            }}
            onClick={() => handleClick("Crypto")}
          >
            Crypto
          </Box>
        </>
      )}
    </Box>
  );
};

export default FeedFilters;
