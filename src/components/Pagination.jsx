import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../store/postsSlice";
import { Pagination } from "react-bootstrap";

export default function PostPagination() {
  const { allPosts, currentPage } = useSelector((state) => state.posts);
  const dispatch = useDispatch();
  const totalPages = Math.ceil(allPosts.length / 6);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "20px 0",
      }}
    >
      <Pagination>
        {[...Array(totalPages)].map((_, i) => (
          <Pagination.Item
            key={i}
            active={i + 1 === currentPage}
            onClick={() => dispatch(setPage(i + 1))}
            style={{
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 5px",
              border: "1px solid #007bff",
              background: i + 1 === currentPage ? "#007bff" : "#fff",
              color: i + 1 === currentPage ? "#fff" : "#000",
              cursor: "pointer",
              boxShadow: "none"
            }}
          >
            {i + 1}
          </Pagination.Item>
        ))}
      </Pagination>
    </div>
  );
}
