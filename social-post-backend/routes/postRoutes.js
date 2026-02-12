const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// =============================
// 1️⃣ Create Post
// =============================
router.post("/", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const newPost = new Post({
      user: req.user.id,
      username: req.user.username,
      text: req.body.text,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    await newPost.save();
    res.json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// =============================
// 2️⃣ Get All Posts
// =============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// =============================
// 3️⃣ Like / Unlike Post
// =============================
router.put("/like/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    const alreadyLiked = post.likes.find(
      (like) => like.user.toString() === req.user.id
    );

    if (alreadyLiked) {
      // Unlike
      post.likes = post.likes.filter(
        (like) => like.user.toString() !== req.user.id
      );
    } else {
      // Like
      post.likes.push({
        user: req.user.id,
        username: req.user.username,
      });
    }

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// =============================
// 4️⃣ Add Comment
// =============================
router.put("/comment/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const newComment = {
      user: req.user.id,
      username: req.user.username,
      text: req.body.text,
    };

    post.comments.unshift(newComment);

    await post.save();

    res.json(post);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
