import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        login(data.token, data.user);
        navigate('/app/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-black selection:text-white">
      {/* Left Pane - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative">
        <Link to="/" className="absolute top-8 left-8 sm:top-12 sm:left-12 flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <span className="text-[16px] font-semibold tracking-tight text-black">ParentGuard</span>
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full mx-auto mt-16 lg:mt-0"
        >
          <h2 className="text-3xl sm:text-4xl font-medium text-black tracking-tight mb-2">Welcome back</h2>
          <p className="text-[15px] text-[#666666] mb-8">Enter your details to access your family dashboard.</p>
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-[13px] font-medium"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-[13px] font-medium text-black">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-[13px] font-medium text-black">
                  Password
                </label>
                <a href="#" className="text-[12px] font-medium text-[#666666] hover:text-black transition-colors">
                  Forgot password?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 rounded-xl text-[14px] font-medium text-white bg-black hover:bg-[#333333] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all disabled:opacity-50 group"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </>
              )}
            </button>
          </form>
          
          <p className="mt-8 text-center text-[14px] text-[#666666]">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-black hover:underline underline-offset-4">
              Create one now
            </Link>
          </p>
        </motion.div>
      </div>
      
      {/* Right Pane - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0A0A0A] text-white flex-col justify-between p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-[11px] font-mono uppercase tracking-widest">
            Secure & Encrypted
          </div>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <h3 className="text-4xl font-medium leading-[1.15] tracking-tight mb-8">
            "ParentGuard has completely transformed how we manage our household. The mental load is finally shared."
          </h3>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-mono text-[14px]">
              SJ
            </div>
            <div>
              <p className="font-medium text-[15px]">Sarah Jenkins</p>
              <p className="text-[13px] text-white/50">Mother of 3</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
