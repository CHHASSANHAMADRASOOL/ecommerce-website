"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  // Mock Data - In real app, fetch this from NeonDB
  const stats = [
    { label: "Total Revenue", value: "$4.2M", detail: "+12% this month" },
    { label: "Active Inquiries", value: "24", detail: "5 urgent requests" },
    { label: "Showroom Fleet", value: "12 Units", detail: "2 new arrivals" },
    { label: "System Status", value: "Optimal", detail: "AI Agent Active" },
  ];

  return (
    <div className="min-h-screen bg-[#020202] pt-32 pb-20 px-6 md:px-16 text-white font-inter">
      {/* --- BACKGROUND GLOW --- */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-gold-600/5 blur-[150px] -z-10" />

      <div className="max-w-[1600px] mx-auto">
        {/* --- HEADER --- */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-gold-500 text-[10px] tracking-[0.8em] uppercase font-black mb-2">Executive Terminal</h2>
            <h1 className="text-5xl font-playfair italic">Command Center</h1>
          </div>
          <div className="flex gap-4">
            <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-3">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] tracking-widest uppercase font-bold text-zinc-400">Database: Connected</span>
            </div>
            <div className="px-6 py-2 bg-gold-600/10 border border-gold-600/20 rounded-full text-gold-500 text-[10px] tracking-widest font-bold uppercase">
              Admin: Ch Hassan Hamad
            </div>
          </div>
        </header>

        {/* --- STATS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 rounded-[35px] hover:border-gold-500/40 transition-all group"
            >
              <p className="text-zinc-500 text-[9px] tracking-[0.4em] uppercase font-bold mb-4">{stat.label}</p>
              <h3 className="text-4xl font-playfair italic mb-2 group-hover:text-gold-500 transition-colors">{stat.value}</h3>
              <p className="text-zinc-600 text-[10px] italic">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* --- RECENT MESSAGES (GMAIL STYLE) --- */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-playfair italic">Recent Concierge Requests</h3>
              <button className="text-[9px] text-gold-500 uppercase tracking-widest border-b border-gold-500 pb-1">View All</button>
            </div>
            
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between p-5 rounded-2xl bg-black/40 border border-white/5 hover:bg-white/5 transition-all cursor-pointer group">
                  <div className="flex items-center gap-5">
                    <div className="w-10 h-10 rounded-full bg-gold-600/20 flex items-center justify-center text-gold-500 font-bold text-xs">U</div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-tighter">Client Inquest #{item}02</h4>
                      <p className="text-[11px] text-zinc-500 italic">Requesting a private viewing of the RS6 GT....</p>
                    </div>
                  </div>
                  <span className="text-[9px] text-zinc-600 font-bold group-hover:text-gold-500 transition-colors">2 HOURS AGO</span>
                </div>
              ))}
            </div>
          </div>
<p />e 
          {/* --- QUICK ACTIONS --- */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-gradient-to-br from-gold-900/20 to-black border border-gold-500/20 p-10 rounded-[40px]">
              <h3 className="text-gold-500 text-[10px] tracking-[0.5em] font-black uppercase mb-8 italic">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-4">
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-gold-600 hover:text-black transition-all">
                  + Add New Fleet Asset
                </button>
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-gold-600 hover:text-black transition-all">
                  Broadcast VIP Message
                </button>
                <button className="w-full py-4 bg-red-900/10 border border-red-500/20 rounded-2xl text-[9px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500 hover:text-white transition-all">
                  System Lockdown
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}