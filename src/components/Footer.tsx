import React from 'react';
import { BookOpen, Github, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="glass mt-20 border-t border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-700" />
              <span className="text-xl font-bold text-slate-800">OpenBooks</span>
            </div>
            <p className="text-slate-600 text-sm">
              Democratizing access to knowledge through open source technology and beautiful design.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-800 mb-4">Library</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-blue-600">Trending</a></li>
              <li><a href="#" className="hover:text-blue-600">Classics</a></li>
              <li><a href="#" className="hover:text-blue-600">New Arrivals</a></li>
              <li><a href="#" className="hover:text-blue-600">Authors</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Careers</a></li>
              <li><a href="#" className="hover:text-blue-600">Blog</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/50 rounded-full hover:bg-blue-50 transition-colors">
                <Twitter className="w-5 h-5 text-slate-600" />
              </a>
              <a href="#" className="p-2 bg-white/50 rounded-full hover:bg-blue-50 transition-colors">
                <Github className="w-5 h-5 text-slate-600" />
              </a>
              <a href="#" className="p-2 bg-white/50 rounded-full hover:bg-blue-50 transition-colors">
                <Instagram className="w-5 h-5 text-slate-600" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200/50 text-center text-sm text-slate-500">
          © 2024 OpenBooks. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
