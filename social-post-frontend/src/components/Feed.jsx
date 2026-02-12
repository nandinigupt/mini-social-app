import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "./PostCard";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");

      // 🔥 Transform backend data to match your dummy structure
      const formattedPosts = res.data.map((post) => ({
        id: post._id,
        _id: post._id,
        username: post.username || "Unknown User",
        email: post.email || "",
        date: new Date(post.createdAt).toLocaleString(),
        content: post.text,
        image: post.image,
        likes: post.likes.length,
        comments: post.comments.length,
        following: false,
      }));

      setPosts(formattedPosts);
    } catch (err) {
      console.log("Error fetching posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
};

export default Feed;
