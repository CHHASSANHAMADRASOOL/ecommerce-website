"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function VIPLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Aapki .env wali password key yahan check hogi
    if (password === "Hassan_VIP_2026") { 
      router.push('/admin/dashboard');
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center px-6 relative overflow-hidden">
      
      {/* --- AMBIENT BACKGROUND LIGHTING --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-zinc-800/20 blur-[100px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[450px] bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-12 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative Top Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />

        <div className="text-center mb-10">
          <h2 className="text-gold-500 text-[10px] tracking-[0.8em] uppercase font-black mb-4">Secure Access</h2>
          <h1 className="text-4xl font-playfair italic text-white tracking-tight">Executive Login</h1>
          <p className="text-zinc-500 text-[9px] uppercase tracking-[0.3em] mt-4">Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-2">
            <label className="text-[9px] text-zinc-500 uppercase tracking-widest ml-1 font-bold">Access Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className={`w-full bg-black/40 border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500/50 transition-all font-mono tracking-widest placeholder:text-zinc-800`}
            />
            {error && <p className="text-red-500 text-[8px] uppercase tracking-widest mt-2 animate-bounce">Access Denied: Invalid Key</p>}
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 bg-[length:200%_auto] hover:bg-right transition-all duration-700 text-black font-black uppercase tracking-[0.4em] rounded-2xl shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-[8px] text-zinc-600 uppercase tracking-[0.5em] italic">
            CH HASSAN HAMAD • ENCRYPTED TERMINAL
          </p>
        </div>
      </motion.div>

      {/* Floating Particles for VIP Feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none" />
    </div>
  );
}