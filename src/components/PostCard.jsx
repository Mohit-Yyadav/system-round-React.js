import React from "react";
import { useDispatch } from "react-redux";
import { removePost } from "../store/postsSlice";
import { Card, Button } from "react-bootstrap";

export default function PostCard({ post }) {
  const dispatch = useDispatch();

  return (
    <Card 
    className="shadow-sm h-100 position-relative"
    style={{borderRadius: '12px '}}>
      <Button
        variant="light"
        size="sm"
        style={{ position: "absolute", top: "2px", right: "8px",
          border: 'none',
          color: '#ff4d4f',
          fontSize: '18px',
          fontWeight: 'bold',
          margin: '2px',
         
         }}
        onClick={() => dispatch(removePost(post.id))}
      >
        X
      </Button>
    
      <Card.Body
        style={{ display: "flex", flexDirection: "column", padding: "12px" }}>
        <Card.Title
        style={{
        
          fontWeight: 'bold',
          margin: '2px',
        }}
        >{post.title.slice(0, 30)}...</Card.Title>
        <Card.Text>{post.body.slice(0, 35)}...</Card.Text>
        <small className="text-muted">Mon,21 Dec 2020 14:57 GMT </small>
      </Card.Body>
        <Card.Img
        variant="top"
        src={`https://picsum.photos/200/150?random=${post.id}`}
        style={{ borderTopLeftRadius: '12px', borderTopRightRadius: '12px',
          padding: '20px',
          height: '200px',
          objectFit: 'cover',
          width: '100%',

         }}
      />
    </Card>
  );
}
