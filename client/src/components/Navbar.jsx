import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isAdmin = location.startsWith("/admin");

  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex justify-between items-center">
          <Link href="/" className="nav-brand">
            StudentProject
          </Link>

          {/* Desktop Menu */}
          <div className="nav-links" style={{ display: isOpen ? 'flex' : undefined }}>
            {!isAdmin ? (
              <>
                <a href="#projects" className="nav-link">Projects</a>
                <a href="#clients" className="nav-link">Clients</a>
                <a href="#contact" className="nav-link">Contact</a>
                <Link href="/admin">
                  <span className="nav-btn">Admin Panel</span>
                </Link>
              </>
            ) : (
              <>
                 <Link href="/">
                  <span className="nav-link">View Site</span>
                </Link>
                <Link href="/admin">
                  <span className={location === '/admin' ? 'nav-link' : 'nav-link'}>Dashboard</span>
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center" style={{ display: 'none' }}> 
            <button onClick={() => setIsOpen(!isOpen)} style={{fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer'}}>
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
