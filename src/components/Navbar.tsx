import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600/20 p-2 rounded-lg backdrop-blur-sm">
            <BookOpen className="w-6 h-6 text-blue-700" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
            OpenBooks
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <a href="#books" className="hover:text-blue-600 transition-colors">Library</a>
          <a href="#benefits" className="hover:text-blue-600 transition-colors">Benefits</a>
          <a href="#testimonials" className="hover:text-blue-600 transition-colors">Reviews</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/30 rounded-full transition-colors">
            <Search className="w-5 h-5 text-slate-600" />
          </button>
          <Link to="/signin" className="glass-btn hidden md:block">
            Sign In
          </Link>
          <Link to="/signup" className="glass-btn bg-blue-600/80 text-white hover:bg-blue-700/80 border-none hidden md:block">
            Sign Up
          </Link>
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-slate-600" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
