import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./scenes/layout";
import Dashboard from "./scenes/dashboard";
import Inventory from "./scenes/inventory";
import Invoices from "./scenes/invoices";
import Login from "./scenes/login";
import Register from "./scenes/register";
import { useSelector } from "react-redux";
import { type RootState } from "./state/store";

function App() {
  const isAuth = Boolean(useSelector((state: RootState) => state.auth.token));

  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={isAuth ? <Layout /> : <Navigate to="/login" />}>
            <Route path="/" element={<Navigate to="/inventory" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/invoices" element={<Invoices />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
