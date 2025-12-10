import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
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
             {/* Note: In a real CSS implementation, we'd use media queries for mobile menu toggle. 
                 For this prototype with vanilla CSS, keeping it simple. */}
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
            {/* Hidden on desktop usually, controlled by CSS media queries in real responsive site */}
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
