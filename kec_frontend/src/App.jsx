import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import AdminProducts from "./pages/AdminProducts";

export default function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")),
  );

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Products user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route
          path="/cart"
          element={user ? <Cart /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={
            user?.user?.isAdmin ? <AdminProducts /> : <Navigate to="/" />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
