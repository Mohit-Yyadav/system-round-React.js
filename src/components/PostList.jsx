import React from "react";
import { useSelector } from "react-redux";
import PostCard from "./PostCard";
export default function PostList() {
    const {allPosts,currentPage} = useSelector((state) => state.posts);
    const start = (currentPage - 1) * 6;
    const currentPosts = allPosts.slice(start, start + 6);

    return (
        <div style={{display:"flex", flexWrap:"wrap", gap:"20px", justifyContent:"center",
            backgroundColor: "rgba(131, 195, 243, 0.1)", padding: "20px", borderRadius: "12px"
        }}>
           {currentPosts.map((post) => (
               <PostCard key={post.id} post={post} />
           ))}
        </div>
    );
}
