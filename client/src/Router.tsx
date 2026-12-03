import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import Layout from "./pages/Layout/Layout";
import Statement from "./pages/Statement/Statement";
import Accounts from "./pages/Accounts/Accounts";
import Categories from "./pages/Categories/Categories";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

export default function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/statement" element={<Statement />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/categories" element={<Categories />} />
        
      </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

    </Routes>
  )
}
