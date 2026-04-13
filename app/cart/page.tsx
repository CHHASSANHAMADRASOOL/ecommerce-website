"use client";
import Navbar from '@/components/Navbar';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Mock Data: In real app, get this from your Context or Redux
const initialCart = [
  { id: 1, name: "Land Cruiser V8 Edition", price: 85000, img: "https://images.unsplash.com/photo-1594568284297-7c64464062b1?q=80&w=400", qty: 1 },
  { id: 2, name: "AI Automation Suite", price: 12500, img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400", qty: 1 },
];

export default function VIPCart() {
  const [cart, setCart] = useState(initialCart);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const luxuryTax = subtotal * 0.05; // 5% VIP Tax

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#020202] pt-32 pb-20 px-6 md:px-20">
      {/* --- BACKGROUND GLOW --- */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-600/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-[1400px] mx-auto">
        <header className="mb-12">
          <h2 className="text-gold-500 text-[10px] tracking-[0.8em] uppercase font-black mb-2 animate-pulse">Your Selection</h2>
          <h1 className="text-5xl font-playfair italic text-white">The Vault Cart</h1>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* --- ITEMS LIST --- */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.length > 0 ? cart.map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white/5 backdrop-blur-3xl border border-white/10 p-6 rounded-[30px] flex items-center gap-6 group hover:border-gold-500/30 transition-all duration-500"
                >
                  <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded-2xl border border-white/5 grayscale group-hover:grayscale-0 transition-all" />
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-playfair italic text-white">{item.name}</h3>
                    <p className="text-gold-500/60 text-[10px] tracking-widest uppercase font-bold mt-1">Certified Asset</p>
                  </div>

                  <div className="text-right">
                    <p className="text-white font-light tracking-tighter text-xl">${item.price.toLocaleString()}</p>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-[9px] text-zinc-500 uppercase tracking-widest mt-2 hover:text-red-500 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              )) : (
                <div className="text-center py-20 border border-dashed border-white/10 rounded-[40px]">
                  <p className="text-zinc-500 tracking-[0.4em] uppercase text-xs">Your vault is empty.</p>
                  <Link href="/products" className="text-gold-500 text-[10px] uppercase tracking-widest mt-4 inline-block border-b border-gold-500">Back to Showroom</Link>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* --- ORDER SUMMARY --- */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-zinc-900/80 to-black border border-gold-500/20 p-10 rounded-[40px] sticky top-32">
              <h3 className="text-gold-500 text-[10px] tracking-[0.5em] font-black uppercase mb-8">Executive Summary</h3>
              
              <div className="space-y-4 border-b border-white/5 pb-8 mb-8">
                <div className="flex justify-between text-zinc-400 text-xs tracking-widest">
                  <span>SUBTOTAL</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400 text-xs tracking-widest">
                  <span>LUXURY TAX (5%)</span>
                  <span>${luxuryTax.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-10">
                <span className="text-[10px] text-zinc-500 tracking-[0.3em] font-bold">TOTAL ASSETS</span>
                <span className="text-4xl font-playfair text-white italic bg-gradient-to-b from-white to-gold-500 bg-clip-text text-transparent">
                  ${(subtotal + luxuryTax).toLocaleString()}
                </span>
              </div>

              <button className="w-full py-5 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 bg-[length:200%_auto] hover:bg-right transition-all duration-700 text-black font-black uppercase tracking-[0.4em] rounded-2xl shadow-[0_10px_40px_rgba(212,175,55,0.3)]">
                Secure Checkout
              </button>
              <Navbar />
              <p className="text-[8px] text-zinc-600 text-center mt-6 tracking-widest uppercase italic">
                Processed via Private VIP Terminal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}