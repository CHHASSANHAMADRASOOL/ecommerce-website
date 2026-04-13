"use client";
import Navbar from '@/components/Navbar';
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  
  // Audio Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      // Play VIP Success Sound
      if (audioRef.current) audioRef.current.play();
      setStatus("MESSAGE DISPATCHED SUCCESSFULLY");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setStatus("ERROR IN DISPATCH");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020202] pt-40 pb-20 px-6 flex flex-col items-center">
      {/* Audio Element (Place your mp3 in public folder) */}
      <audio ref={audioRef} src="/success_chime.mp3" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-[50px] p-12 backdrop-blur-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-600/10 blur-3xl" />
        
        <div className="text-center mb-12">
          <h2 className="text-gold-500 text-[10px] tracking-[1em] uppercase font-black mb-4">Concierge</h2>
          <h1 className="text-5xl font-playfair italic text-white">Private Inquiry</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <input 
              required
              type="text" 
              placeholder="YOUR FULL NAME"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold-500 text-white tracking-widest text-[10px] transition-all"
            />
            <input 
              required
              type="email" 
              placeholder="GMAIL ADDRESS"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold-500 text-white tracking-widest text-[10px] transition-all"
            />
          </div>
          <textarea 
            required
            placeholder="HOW CAN THE AI AGENT ASSIST YOU?"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-gold-500 text-white tracking-widest text-[10px] transition-all resize-none"
          />

          <button 
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-gold-700 to-gold-500 text-black font-black uppercase tracking-[0.5em] rounded-2xl hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all disabled:opacity-50"
          >
            {loading ? "SENDING..." : "Dispatch Message"}
          </button>
        </form>
<Navbar />
        {status && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="mt-8 text-center text-gold-500 text-[10px] tracking-widest font-bold"
          >
            {status}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}