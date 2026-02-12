import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Stack,
  Divider,
  TextField,
} from "@mui/material";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import { useState } from "react";
import API from "../services/api";

const PostCard = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
const [liked, setLiked] = useState(false);
const [commentText, setCommentText] = useState("");
const [commentsCount, setCommentsCount] = useState(post.comments);

  const [followers, setFollowers] = useState(post.following);

  const handleLike = async () => {
  try {
    const res = await API.put(`/posts/like/${post._id}`);
    setLikes(res.data.likes.length);
  } catch (err) {
    console.log(err);
  }
};
const handleComment = async () => {
  if (!commentText) return;

  try {
    const res = await API.put(
      `/posts/comment/${post._id}`,
      { text: commentText }
    );

    setCommentsCount(res.data.comments.length);
    setCommentText("");
  } catch (err) {
    console.log(err);
  }
};
const handleShare = async () => {
  const postUrl = `${window.location.origin}/post/${post._id}`;

  if (navigator.share) {
    await navigator.share({
      title: "Check this post",
      text: post.content,
      url: postUrl,
    });
  } else {
    navigator.clipboard.writeText(postUrl);
    alert("Post link copied!");
  }
};



  const handleFollow = () => {
    setFollowers(!followers);
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardContent>
        {/* HEADER */}
        <Stack direction="row" justifyContent="space-between">
          <Stack direction="row" spacing={2}>
            <Avatar src={post.profilePic}>
              {post.username?.[0]}
            </Avatar>

            <Box>
              <Typography fontWeight="bold">
                {post.username}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {post.email}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {post.date}
              </Typography>
            </Box>
          </Stack>

          <Button
            variant={followers ? "outlined" : "contained"}
            size="small"
            onClick={handleFollow}
          >
            {followers ? "Following" : "Follow"}
          </Button>
        </Stack>

        {/* POST TEXT */}
        <Typography sx={{ mt: 2 }}>
          {post.text}
        </Typography>

        {/* POST IMAGE */}
        {post.image && (
          <Box
            component="img"
            src={`http://localhost:5000${post.image}`}
            alt="post"
            sx={{
              width: "100%",
              borderRadius: 2,
              mt: 2,
              maxHeight: 400,
              objectFit: "cover",
            }}
          />
        )}

        <Divider sx={{ my: 2 }} />

        {/* ACTIONS */}
        <Stack
          direction="row"
          justifyContent="space-around"
          alignItems="center"
        >
          <Button
            startIcon={<ThumbUpAltOutlinedIcon />}
            onClick={handleLike}
            sx={{ color: liked ? "primary.main" : "inherit" }}
          >
            Like ({likes})
          </Button>

          <Box sx={{ mt: 2 }}>
  <TextField
    fullWidth
    size="small"
    placeholder="Write a comment..."
    value={commentText}
    onChange={(e) => setCommentText(e.target.value)}
  />

  <Button
    size="small"
    sx={{ mt: 1 }}
    variant="contained"
    onClick={handleComment}
  >
    Comment
  </Button>
</Box>

          <Button
  startIcon={<ShareOutlinedIcon />}
  onClick={handleShare}
>
  Share
</Button>

        </Stack>
      </CardContent>
    </Card>
  );
};

export default PostCard;
