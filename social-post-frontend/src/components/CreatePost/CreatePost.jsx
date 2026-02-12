import { Card, Typography, TextField, Box } from "@mui/material";
import { useState } from "react";
import ActionBar from "./ActionBar";
import PostTypeToggle from "./PostTypeToggle";
import API from "../../services/api";

const CreatePost = ({ postType, setPostType }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const handlePost = async () => {
  if (!text && !image) {
    alert("Add text or image");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("text", text);

    if (image) {
      formData.append("image", image);
    }

    await API.post("/posts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setText("");
    setImage("");
    window.location.reload();
  } catch (err) {
    console.log(err);
    alert("Post failed");
  }
};


  return (
    <Card sx={{ m: 2, p: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography fontWeight="bold">Create Post</Typography>
        <PostTypeToggle active={postType} setActive={setPostType} />
      </Box>

      <TextField
        fullWidth
        multiline
        placeholder="What's on your mind?"
        variant="standard"
        value={text}
        onChange={(e) => setText(e.target.value)}
        sx={{ mt: 2 }}
      />

      {/* Optional image URL */}
      <TextField
        fullWidth
        placeholder="Image URL (optional)"
        variant="standard"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        sx={{ mt: 2 }}
      />

      <ActionBar
        text={text}
        setText={setText}
        image={image}
        setImage={setImage}
        handlePost={handlePost}
      />
    </Card>
  );
};

export default CreatePost;
