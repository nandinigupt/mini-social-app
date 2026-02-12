import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost/CreatePost";
import FeedFilters from "../components/FeedFilters";
import Feed from "../components/Feed";
import { AuthContext } from "../context/AuthContext";

const Social = () => {
  const [postType, setPostType] = useState("post");
  const { user } = useContext(AuthContext);

  return (
    <>
      <Navbar user={user} />
      <CreatePost postType={postType} setPostType={setPostType} />
      <FeedFilters type={postType} />
      <Feed />
    </>
  );
};

export default Social;
