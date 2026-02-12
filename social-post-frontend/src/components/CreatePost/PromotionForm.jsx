import { TextField, Button, MenuItem, Box, Typography } from "@mui/material";

const PromotionForm = () => {
  return (
    <>
      <Typography sx={{ mt: 2, fontWeight: "bold" }}>
        Create Promotion
      </Typography>

      <TextField fullWidth label="App / Website Name" sx={{ mt: 2 }} />
      <TextField fullWidth label="Promotion Title" sx={{ mt: 2 }} />
      <TextField
        fullWidth
        multiline
        label="Promotion Description"
        sx={{ mt: 2 }}
      />

      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <TextField fullWidth label="Button Text" />
        <TextField select fullWidth label="Select Category">
          <MenuItem value="refer">Refer & Earn</MenuItem>
          <MenuItem value="crypto">Crypto</MenuItem>
        </TextField>
      </Box>

      <TextField fullWidth label="Button Link" sx={{ mt: 2 }} />

      <Button fullWidth sx={{ mt: 3 }} variant="contained">
        Promote
      </Button>
    </>
  );
};

export default PromotionForm;
