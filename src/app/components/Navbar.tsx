import React from 'react';
import { Button } from './ui/button';

interface NavbarProps {
  onAuthClick: () => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  userName?: string;
}

export function Navbar({ onAuthClick, isAuthenticated, onLogout, userName }: NavbarProps) {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b sticky top-0 z-50">
      <div className="bg-blue-800 text-white px-5 py-2 rounded-lg font-bold hover:bg-blue-900 cursor-pointer">
        ResumeTool
      </div>
      <div className="hidden md:flex space-x-8 font-medium">
        <a href="#" className="hover:text-blue-600">Score My Resume</a>
        <a href="#" className="hover:text-blue-600">Targeted Resume</a>
        <a href="#" className="hover:text-blue-600">LinkedIn review</a>
        <a href="#" className="hover:text-blue-600">Cover Letter Generator</a>
      </div>
      <div className="flex items-center gap-4">
        {isAuthenticated && userName && (
          <span className="text-sm text-slate-600">Welcome, {userName}</span>
        )}
        <Button 
          onClick={isAuthenticated ? onLogout : onAuthClick}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700"
        >
          {isAuthenticated ? 'Logout' : 'Login Or Sign Up'}
        </Button>
      </div>
    </nav>
  );
}
