import React, { useState } from "react";
import { TextField, Button, Box, Checkbox, FormControlLabel } from "@mui/material";

const TodoForm = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, desc, status });
    setTitle("");
    setDesc("");
    setStatus(false);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} mb={2}>
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        fullWidth
        margin="normal"
      />
      <FormControlLabel
        control={<Checkbox checked={status} onChange={(e) => setStatus(e.target.checked)} />}
        label="Completed"
      />
      <Button type="submit" variant="contained" color="primary" sx={{ mt: 1 }}>
        Add Todo
      </Button>
    </Box>
  );
};

export default TodoForm;
