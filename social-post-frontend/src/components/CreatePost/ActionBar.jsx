import { Box, IconButton, Button, Paper } from "@mui/material";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import ImageIcon from "@mui/icons-material/Image";
import PollIcon from "@mui/icons-material/Poll";
import CampaignIcon from "@mui/icons-material/Campaign";
import { useState } from "react";
import PollForm from "./PollForm";
import PromotionForm from "./PromotionForm";

const emojis = [
  "😀","😁","😂","🤣","😍","😘",
  "🔥","👍","👏","🎉","🥳","😎","🚀",
  "💯","❤️","🤩","😢","😡","🙌"
];

const ActionBar = ({ text, setText, image, setImage, handlePost }) => {
  const [showEmoji, setShowEmoji] = useState(false);
  const [showPoll, setShowPoll] = useState(false);
  const [showPromotion, setShowPromotion] = useState(false);

 const addEmoji = (emoji) => {
  setText(text + emoji);
};


  const handlePoll = () => {
    setShowPoll(!showPoll);
    setShowEmoji(false);
    setShowPromotion(false);
  };

  const handlePromotion = () => {
    setShowPromotion(!showPromotion);
    setShowEmoji(false);
    setShowPoll(false);
  };

  const handleEmoji = () => {
    setShowEmoji(!showEmoji);
    setShowPoll(false);
    setShowPromotion(false);
  };

  return (
    <>
      {/* ACTION BAR */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          mt: 2,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* IMAGE UPLOAD */}
        <IconButton component="label">
          <ImageIcon />
          <input
  hidden
  type="file"
  accept="image/*"
  onChange={(e) => {
  const file = e.target.files[0];
  if (file) {
    setImage(file);   // ✅ store actual file
  }
}}
/>

        </IconButton>

        {/* EMOJI */}
        <IconButton onClick={handleEmoji}>
          <EmojiEmotionsIcon />
        </IconButton>

        {/* POLL */}
        <IconButton onClick={handlePoll}>
          <PollIcon />
        </IconButton>

        {/* PROMOTE */}
        <IconButton onClick={handlePromotion}>
          <CampaignIcon />
        </IconButton>

        {/* POST BUTTON */}
        <Button
  sx={{ ml: "auto" }}
  variant="contained"
  onClick={handlePost}
>
  Post
</Button>

      </Box>

      {/* WHATSAPP STYLE EMOJI PANEL */}
      {showEmoji && (
        <Paper
          elevation={3}
          sx={{
            mt: 2,
            p: 2,
            maxHeight: "250px",
            overflowY: "auto",
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            borderRadius: 2,
          }}
        >
          {emojis.map((emoji) => (
            <Box
              key={emoji}
              sx={{
                fontSize: 24,
                cursor: "pointer",
                transition: "0.2s",
                "&:hover": { transform: "scale(1.2)" },
              }}
              onClick={() => addEmoji(emoji)}
            >
              {emoji}
            </Box>
          ))}
        </Paper>
      )}

      {/* POLL FORM */}
      {showPoll && (
        <Box sx={{ mt: 2 }}>
          <PollForm />
        </Box>
      )}

      {/* PROMOTION FORM */}
      {showPromotion && (
        <Box sx={{ mt: 2 }}>
          <PromotionForm />
        </Box>
      )}
    </>
  );
};

export default ActionBar;
