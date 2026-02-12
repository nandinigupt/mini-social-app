import { TextField, Box, Typography } from "@mui/material";
import { useState } from "react";
import { ovalStyle } from "../../styles/oval";

const PollForm = () => {
  const [options, setOptions] = useState(["", ""]);

  const addOption = () => {
    if (options.length < 4) setOptions([...options, ""]);
  };

  return (
    <>
      {options.map((opt, i) => (
        <TextField
          key={i}
          fullWidth
          placeholder={`Option ${i + 1}`}
          sx={{ mt: 1 }}
        />
      ))}

      {options.length < 4 && (
        <Typography sx={{ mt: 1, cursor: "pointer" }} onClick={addOption}>
          + Add Option
        </Typography>
      )}

      <Typography sx={{ mt: 2 }}>Poll Duration:</Typography>

      <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
        <Box sx={ovalStyle}>24h</Box>
        <Box sx={ovalStyle}>3 Days</Box>
        <Box sx={ovalStyle}>7 Days</Box>
      </Box>
    </>
  );
};

export default PollForm;
