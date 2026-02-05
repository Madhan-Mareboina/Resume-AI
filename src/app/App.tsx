import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Navbar } from './components/Navbar';
import { UploadArea } from './components/UploadArea';
import { AuthModal } from './components/AuthModal';
import { ResultsModal } from './components/ResultsModal';
import { Toaster, toast } from 'sonner';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface User {
  id: string;
  email: string;
  name: string;
}

interface ResumeAnalysis {
  overallScore: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  scores: {
    formatting: number;
    content: number;
    impact: number;
    keywords: number;
    brevity: number;
    achievements: number;
  };
  detailedFeedback: {
    formatting: string;
    content: string;
    impact: string;
    keywords: string;
    brevity: string;
    achievements: string;
  };
  recommendations: string[];
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string>('');

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (session && !error) {
        setAccessToken(session.access_token);
        setUser({
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.name || 'User',
        });
      }
    } catch (error) {
      console.error('Session check error:', error);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast.error(error.message);
        throw error;
      }

      if (data.session) {
        setAccessToken(data.session.access_token);
        setUser({
          id: data.user.id,
          email: data.user.email || '',
          name: data.user.user_metadata?.name || 'User',
        });
        toast.success('Successfully logged in!');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const handleSignup = async (email: string, password: string, name: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-b68d01f2/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password, name }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Signup failed');
        throw new Error(data.error);
      }

      toast.success('Account created! Please log in.');
      
      // Auto-login after signup
      await handleLogin(email, password);
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setAccessToken(null);
      toast.success('Successfully logged out');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to logout');
    }
  };

  const handleFileSelect = async (file: File) => {
    setIsUploading(true);
    setCurrentFileName(file.name);
    
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-b68d01f2/upload`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken || publicAnonKey}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Upload failed');
        throw new Error(data.error);
      }

      setCurrentAnalysis(data.analysis);
      setIsResultsModalOpen(true);
      toast.success('Resume analyzed successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to analyze resume. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Toaster position="top-right" richColors />
      
      <Navbar
        onAuthClick={() => setIsAuthModalOpen(true)}
        isAuthenticated={!!user}
        onLogout={handleLogout}
        userName={user?.name}
      />

      <header className="max-w-4xl mx-auto text-center py-16 px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          Get an expert review of your <span className="text-blue-600">work</span>, instantly.
        </h1>
        <p className="text-lg text-slate-600 mb-10">
          Our AI-powered platform scores your performance based on key criteria industry leaders look for. Get actionable steps to improve today.
        </p>

        <UploadArea onFileSelect={handleFileSelect} isUploading={isUploading} />
      </header>

      <section className="bg-white py-10 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Trusted by professionals at
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="text-2xl font-bold">GOOGLE</span>
            <span className="text-2xl font-bold">AMAZON</span>
            <span className="text-2xl font-bold">META</span>
            <span className="text-2xl font-bold">NVIDIA</span>
            <span className="text-2xl font-bold">INFOSYS</span>
            <span className="text-2xl font-bold">MICROSOFT</span>
            <span className="text-2xl font-bold">QUALCOMM</span>
            <span className="text-2xl font-bold">TENCENT</span>
            <span className="text-2xl font-bold">APPLE</span>
            <span className="text-2xl font-bold">TATA</span>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              The Most Advanced Resume Checker, Powered By AI
            </h2>
            <p className="text-slate-500 text-lg">
              Go beyond basic checks. We use leading technology to grade your work on 20+ specific metrics that managers actually pay attention to.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-center text-slate-700">
                <span className="bg-blue-100 text-blue-600 p-1 rounded-full mr-3">✓</span>
                In-depth impact analysis.
              </li>
              <li className="flex items-center text-slate-700">
                <span className="bg-blue-100 text-blue-600 p-1 rounded-full mr-3">✓</span>
                Style and brevity checks.
              </li>
              <li className="flex items-center text-slate-700">
                <span className="bg-blue-100 text-blue-600 p-1 rounded-full mr-3">✓</span>
                Get the job you deserve, faster.
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-64 rounded-2xl flex items-center justify-center">
            <div className="text-center p-8">
              <div className="text-6xl font-bold text-blue-600 mb-2">AI</div>
              <div className="text-xl text-blue-800 font-semibold">Powered Analysis</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-blue-600 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">READY TO IMPROVE YOUR SCORE NOW?</h2>
        <p className="mb-8 opacity-90">Joined over 1,00,000 users today.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors"
        >
          Get Started
        </button>
      </footer>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />

      <ResultsModal
        isOpen={isResultsModalOpen}
        onClose={() => setIsResultsModalOpen(false)}
        analysis={currentAnalysis}
        fileName={currentFileName}
      />
    </div>
  );
}
