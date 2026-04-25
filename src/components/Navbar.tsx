import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../lib/AuthContext';
import { User } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const { user, profile } = useAuth();

  const isAdmin = profile?.role === 'admin' || user?.email === 'thebarbercraft@gmail.com';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Booking', path: '/booking' },
    { name: 'Rewards', path: '/rewards' },
    { name: 'Contact', path: '/contact' },
  ];

  if (isAdmin) {
    navLinks.push({ name: 'Admin', path: '/admin' });
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm shadow-on-surface/5">
      <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-screen-2xl mx-auto">
        <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-tighter text-tertiary">
          The Barber Craft
        </Link>
        
        <div className="hidden md:flex items-center space-x-10 font-serif text-lg tracking-tight">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition-colors duration-300 relative pb-1 ${
                location.pathname === link.path 
                  ? 'text-secondary border-b border-secondary/30' 
                  : 'text-on-surface hover:text-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link 
            to={user ? "/account" : "/login"}
            className="flex items-center gap-2 text-on-surface hover:text-secondary transition-colors"
          >
            <User size={18} />
            {user ? "Account" : "Sign In"}
          </Link>
        </div>

        <Link 
          to="/booking"
          className="bg-primary text-white px-6 md:px-8 py-2 md:py-3 font-serif text-base md:text-lg tracking-tight hover:scale-95 transition-transform duration-200 ease-in-out"
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
}
