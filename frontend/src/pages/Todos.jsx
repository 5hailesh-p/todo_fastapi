import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import Client from "../api/Client";
import TodoForm from "../compo/TodoForm";
import TodoItems from "../compo/TodoItems";
import { useNavigate } from "react-router-dom";

const Todos = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {

    console.log(token);
    if (!token) {
      navigate("/login")
    }

  }, [])


  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {

    try {
      const response = await Client.get("/todos", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log(response.data);
      if (response.data) {
        setTodos(response.data);
      } else {
        setTodos("no data")
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addTodo = async (todo) => {
    try {
      await Client.post("/addtodos", todo, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await Client.delete(`/todos/${id}`,{
         headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await Client.put(`/todos/${todo.id}`, { ...todo, status: !todo.status });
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
        <TodoItems key={todo.id} todo={todo} onDelete={deleteTodo} onToggle={toggleTodo} />
      ))}
    </Container>
  );
};

export default Todos;
