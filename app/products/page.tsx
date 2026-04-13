"use client";
import Navbar from '@/components/Navbar';
import React from 'react';
import { motion } from 'framer-motion';

// Professional Data Structure
interface Vehicle {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  specs: string[];
}

const showroomFleet: Vehicle[] = [
  {
    id: 1,
    name: "Land Cruiser V8",
    category: "Elite SUV",
    price: "$145,000",
    image: "https://images.unsplash.com/photo-1594568284297-7c64464062b1?q=80&w=1200",
    specs: ["V8 Engine", "Armored Glass", "VIP Interior"]
  },
  {
    id: 2,
    name: "Audi RS6 GT",
    category: "Performance",
    price: "$120,000",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1200",
    specs: ["Twin Turbo", "Quattro Drive", "Matrix LED"]
  },
  {
    id: 3,
    name: "AI Automation Agent",
    category: "Software",
    price: "Custom Tier",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200",
    specs: ["Self-Learning", "24/7 Active", "Cloud Sync"]
  }
];

export default function ProductShowroom() {
  return (
    <div className="min-h-screen bg-[#020202] pt-32 pb-20 px-6 md:px-16 overflow-hidden relative">
      
      {/* --- AMBIENT GLOW SYSTEM --- */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-gold-600/5 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-zinc-800/20 blur-[100px] rounded-full -z-10" />

      <div className="max-w-[1600px] mx-auto">
        <header className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-gold-500 text-[10px] tracking-[0.8em] uppercase font-black mb-4"
          >
            The Global Fleet
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-playfair italic text-white"
          />
            Showroom <span className="bg-gradient-to-r from-white via-gold-400 to-gold-600 bg-clip-text text-transparent">Exhibition</span>
          <h1 />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {showroomFleet.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative bg-white/5 border border-white/10 rounded-[45px] overflow-hidden backdrop-blur-3xl hover:border-gold-500/40 transition-all duration-700 shadow-2xl"
            >
              {/* Image Container with VIP Grayscale Effect */}
              <div className="h-[400px] relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-90" />
                
                <div className="absolute top-6 right-6 px-4 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[8px] text-gold-500 tracking-widest font-black uppercase">
                  {item.category}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-playfair italic text-white mb-2 group-hover:text-gold-400 transition-colors">{item.name}</h3>
                    <div className="flex gap-2">
                      {item.specs.map((spec, i) => (
                        <span key={i} className="text-[7px] text-zinc-500 border border-white/5 px-2 py-1 rounded-sm uppercase tracking-tighter">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xl font-light text-gold-500 tracking-tighter italic">{item.price}</p>
                </div>

                <button className="w-full py-4 bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl group-hover:bg-gold-600 group-hover:text-black group-hover:border-gold-600 transition-all duration-500 relative overflow-hidden">
                   <span className="relative z-10">Acquire Asset</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
<Navbar />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5 pointer-events-none" />
    </div>
  );
}