import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Loader2, ArrowRight, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (data.success) {
        if (data.isApproved) {
          setShowPopup({ type: 'success', message: data.message || 'Registration successful! Redirecting to dashboard...' });
          login(data.token, data.user);
          setTimeout(() => {
            navigate('/app/dashboard');
          }, 2000);
        } else {
          setShowPopup({ type: 'success', message: data.message || 'Registration successful! Please wait for admin approval.' });
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        }
      } else {
        setShowPopup({ type: 'error', message: data.message || 'Registration failed. Please try again.' });
        setError(data.message || 'Signup failed');
      }
    } catch (err) {
      setShowPopup({ type: 'error', message: 'An error occurred during registration.' });
      setError('An error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-black selection:text-white">
      {/* Popup Modal */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 relative overflow-hidden"
            >
              <button 
                onClick={() => setShowPopup(null)}
                className="absolute top-4 right-4 text-[#999999] hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex flex-col items-center text-center mt-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${showPopup.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {showPopup.type === 'success' ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-semibold text-black mb-2 tracking-tight">
                  {showPopup.type === 'success' ? 'Success!' : 'Registration Failed'}
                </h3>
                <p className="text-[14px] text-[#666666]">
                  {showPopup.message}
                </p>
                {showPopup.type === 'error' && (
                  <button
                    onClick={() => setShowPopup(null)}
                    className="mt-6 w-full py-2.5 px-4 rounded-xl text-[14px] font-medium text-white bg-black hover:bg-[#333333] transition-colors"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
          <h2 className="text-3xl sm:text-4xl font-medium text-black tracking-tight mb-2">Create an account</h2>
          <p className="text-[15px] text-[#666666] mb-8">Set up your family's secure digital command center.</p>
          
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
              <label htmlFor="name" className="block text-[13px] font-medium text-black">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            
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
              <label htmlFor="password" className="block text-[13px] font-medium text-black">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-3 border border-[#E5E5E5] rounded-xl bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black text-[14px] transition-colors"
                placeholder="Create a strong password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 rounded-xl text-[14px] font-medium text-white bg-black hover:bg-[#333333] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all disabled:opacity-50 group mt-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Start 14-day free trial
                  <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </>
              )}
            </button>
          </form>
          
          <p className="mt-8 text-center text-[14px] text-[#666666]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-black hover:underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
      
      {/* Right Pane - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F5F5F4] text-black flex-col justify-between p-16 relative overflow-hidden border-l border-[#E5E5E5]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise-pattern-with-subtle-cross-lines.png')] opacity-[0.03] pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-[#666666] text-[11px] font-mono uppercase tracking-widest shadow-sm">
            Join 50,000+ Families
          </div>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <h3 className="text-4xl xl:text-5xl font-medium leading-[1.1] tracking-tighter mb-10">
            Your family's digital command center awaits.
          </h3>
          <div className="space-y-5">
            {[
              "AI-powered document scanning",
              "Smart task prioritization",
              "Bank-grade security & encryption",
              "Shared family calendar sync"
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="flex items-center gap-4"
              >
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-[16px] font-medium text-[#333333]">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
