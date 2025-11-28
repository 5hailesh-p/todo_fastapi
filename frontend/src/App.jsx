import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Todos from "./pages/Todos";
import ProtectedRoutes from "./routes/ProtectedRoutes";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/todos"
          element={
            <ProtectedRoutes>
              <Todos />
            </ProtectedRoutes>
          }
        />
        <Route path="*" element={<Login />} /> {/* fallback */}
      </Routes>
    </Router>
  );
};

export default App;
