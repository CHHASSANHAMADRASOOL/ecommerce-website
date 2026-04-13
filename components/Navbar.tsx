"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
      isScrolled ? "py-3 bg-black/40 backdrop-blur-2xl border-b border-white/5" : "py-8 bg-transparent"
    }`}>
      <div className="max-w-[1500px] mx-auto px-10 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xl font-playfair font-black tracking-[0.4em] bg-gradient-to-r from-gold-400 to-gold-700 bg-clip-text text-transparent">
            HASSAN VIP
          </span>
          <span className="text-[7px] text-zinc-500 tracking-[0.5em] uppercase font-bold">AI Automation Specialist</span>
        </div>

        <div className="hidden md:flex gap-12 text-[9px] uppercase tracking-[0.4em] font-bold text-zinc-400">
          <Link href="/" className="hover:text-gold-500 transition">Home</Link>
          <Link href="/products" className="hover:text-gold-500 transition">Collection</Link>
          <Link href="/cart" className="hover:text-gold-500 transition">Vault</Link>
          <Link href="/contact" className="hover:text-gold-500 transition">Concierge</Link>
        </div>

        <button className="px-8 py-2 border border-gold-600/30 rounded-full text-[9px] uppercase tracking-widest font-black text-gold-500 hover:bg-gold-600 hover:text-black transition-all duration-500">
          Get Invitation
        </button>
      </div>
    </nav>
  );
}