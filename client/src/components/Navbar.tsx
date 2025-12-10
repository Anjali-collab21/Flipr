import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isAdmin = location.startsWith("/admin");

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-primary">FliprProject</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            {!isAdmin ? (
              <>
                <a href="#projects" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Projects</a>
                <a href="#clients" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Clients</a>
                <a href="#contact" className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Contact</a>
                <Link href="/admin">
                  <span className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium cursor-pointer">
                    Admin Panel
                  </span>
                </Link>
              </>
            ) : (
              <>
                 <Link href="/">
                  <span className="text-gray-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium cursor-pointer">
                    View Site
                  </span>
                </Link>
                <Link href="/admin">
                  <span className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${location === '/admin' ? 'text-primary' : 'text-gray-600'}`}>
                    Dashboard
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {!isAdmin ? (
              <>
                <a href="#projects" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Projects</a>
                <a href="#clients" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Clients</a>
                <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Contact</a>
                <Link href="/admin">
                  <span className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:text-primary-dark cursor-pointer">
                    Admin Panel
                  </span>
                </Link>
              </>
            ) : (
              <Link href="/">
                <span className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 cursor-pointer">
                  Back to Site
                </span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
