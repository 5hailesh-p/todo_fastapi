import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import axiosClient from "../api/axiosClient";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const response = await axiosClient.get("/todos");
      setTodos(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTodo = async (todo) => {
    try {
      await axiosClient.post("/todos", todo);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axiosClient.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await axiosClient.put(`/todos/${todo.id}`, { ...todo, status: !todo.status });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" mt={4} mb={2}>My Todos</Typography>
      <TodoForm onSubmit={addTodo} />
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={deleteTodo} onToggle={toggleTodo} />
      ))}
    </Container>
  );
};

export default Todos;
