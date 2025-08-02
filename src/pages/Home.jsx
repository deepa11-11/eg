import { useState } from "react";
import { Container, Typography } from "@mui/material";
import URLForm from "../components/URLForm";
import URLList from "../components/URLList";

export default function Home() {
  const [list, setList] = useState([]);

  const handleNew = (code, url) => {
    setList((prev) => [...prev, [code, url]]);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <URLForm onNewLink={handleNew} />
      <URLList items={list} />
    </Container>
  );
}
