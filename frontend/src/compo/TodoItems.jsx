import React from "react";
import { Box, Typography, IconButton, Checkbox } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const TodoItems = ({ todo, onDelete, onToggle }) => {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={2}
      border={1}
      borderRadius={1}
      mb={1}
    >
      <Box>
        <Typography variant="h6">{todo.title}</Typography>
        <Typography variant="body2">{todo.desc}</Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <Checkbox checked={todo.status} onChange={() => onToggle(todo)} />
        <IconButton onClick={() => onDelete(todo.id)} color="error">
          <DeleteIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default TodoItems;
