import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Mobile from "./pages/Mobile";
import Laptop from "./pages/Laptop";
import About from "./pages/About";
import Team from "./pages/Team";
import Company from "./pages/Company";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrap">
        <header className="topbar">
          <NavLink to="/" className="brand">
            <span className="logo">NR</span>
            <span>Nested Routes</span>
          </NavLink>

          <nav className="toplinks">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
              Products
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              About
            </NavLink>
          </nav>
        </header>

        <div className="layout">
          <aside className="sidebar">
            <h3>Nested Routing</h3>
            <p className="kv">Click Products or About to see sub-pages load below!</p>
          </aside>

          <main className="content">
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/products" element={<Products />}>
                <Route path="mobile" element={<Mobile />} />
                <Route path="laptop" element={<Laptop />} />
              </Route>

              <Route path="/about" element={<About />}>
                <Route path="team" element={<Team />} />
                <Route path="company" element={<Company />} />
              </Route>
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
