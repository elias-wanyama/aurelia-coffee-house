import { Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Shop from './pages/Shop'
import Admin from './pages/Admin'

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">
          AURELIA<span>.</span>
        </h2>

        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>

        <NavLink to="/shop" className="nav-button">
          Explore Coffee
        </NavLink>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">
        <h2>AURELIA<span>.</span></h2>
        <p>Every cup tells a story.</p>
        <p>© 2026 Aurelia Coffee House. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
