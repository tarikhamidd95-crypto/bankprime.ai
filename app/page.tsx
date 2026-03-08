"use client";

import React from "react";
import { 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Mail, 
  Phone, 
  ExternalLink,
  Globe,
  Lock,
  ArrowRight
} from "lucide-react";

export default function BankPrimeLanding() {
  const atomLink = "https://www.atom.com/view/name/BankPrime.ai";

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-cyan-500/30 font-sans">
      
      {/* 1. Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              BANKPRIME.AI
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
          <a 
            href={atomLink}
            target="_blank"
            className="px-6 py-2 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 rounded-full text-sm font-semibold transition-all"
          >
            Buy Now
          </a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Premium Domain Asset
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
              YOUR FUTURE,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">
                AMPLIFIED.
              </span>
            </h1>

            <p className="text-gray-400 text-xl max-w-lg leading-relaxed font-light">
              Predictive Intelligence. Seamless Transactions. Maximum Security. 
              The ultimate domain for the next generation of AI-driven fintech.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={atomLink}
                target="_blank"
                className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold h-16 px-10 rounded-full text-lg shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center gap-2 transition-all hover:scale-105"
              >
                Secure Domain Now <ChevronRight size={20} />
              </a>
              <a 
                href="#contact"
                className="h-16 px-10 rounded-full text-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center"
              >
                Contact Owner
              </a>
            </div>
          </div>

          {/* Visual Element Placeholder */}
          <div className="relative group lg:block hidden">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#020617] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-black p-12 flex items-center justify-center">
                <div className="text-center space-y-4">
                   <div className="text-4xl font-bold tracking-widest text-white/20 uppercase">BankPrime.ai</div>
                   <div className="flex justify-center gap-4">
                      <div className="w-12 h-1 bg-cyan-500 rounded-full"></div>
                      <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="py-24 border-t border-white/5 bg-[#03081c]/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "AI Insights", 
                icon: <Cpu className="w-8 h-8 text-cyan-400" />, 
                desc: "Ideal for predictive banking and automated wealth management." 
              },
              { 
                title: "Maximum Security", 
                icon: <ShieldCheck className="text-blue-500 w-8 h-8" />, 
                desc: "A brand name that evokes trust and high-level biometric protection." 
              },
              { 
                title: "Global Scalability", 
                icon: <Globe className="text-indigo-400 w-8 h-8" />, 
                desc: "Ready for international cross-border financial expansion." 
              }
            ].map((feature, i) => (
              <div key={i} className="group p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/[0.08] transition-all">
                <div className="mb-6 p-4 bg-[#020617] w-fit rounded-2xl border border-white/5">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pricing / Acquisition Section */}
      <section id="pricing" className="py-32 relative overflow-hidden bg-gradient-to-b from-transparent to-cyan-950/20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 md:p-20 relative backdrop-blur-3xl">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Direct Acquisition</h2>
            <div className="mb-10 flex flex-col items-center">
              <span className="text-gray-500 line-through text-2xl mb-2">$4,888</span>
              <span className="text-6xl md:text-9xl font-black text-white">$2,495</span>
              <p className="text-cyan-400 font-bold mt-4 tracking-widest uppercase">Limited Time Listing</p>
            </div>
            <a 
              href={atomLink}
              target="_blank"
              className="block w-full bg-white text-black font-black py-7 rounded-3xl text-2xl hover:bg-cyan-400 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:-translate-y-2 uppercase tracking-tighter"
            >
              Secure Ownership via Atom
            </a>
            <div className="mt-8 flex items-center justify-center gap-6 text-gray-500">
               <span className="flex items-center gap-2"><Lock size={16}/> Escrow Protected</span>
               <span className="flex items-center gap-2"><Zap size={16}/> Fast Transfer</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer / Contact */}
      <footer id="contact" className="py-20 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
            <div className="space-y-6">
              <div className="text-3xl font-black text-white tracking-tighter">BANKPRIME.AI</div>
              <p className="text-gray-500 leading-relaxed">Managed by Tarik Hamid. Professional domain investor specializing in Fintech and AI digital assets.</p>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-white text-xl">Direct Inquiries</h4>
              <div className="space-y-4">
                <a href="mailto:tarik.hamidd95@gmail.com" className="flex items-center gap-4 text-gray-400 hover:text-cyan-400 transition-colors group">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-cyan-500/20 transition-colors"><Mail size={20} /></div>
                  tarik.hamidd95@gmail.com
                </a>
                <a href="https://wa.me/966508192851" target="_blank" className="flex items-center gap-4 text-gray-400 hover:text-green-400 transition-colors group">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-green-500/20 transition-colors"><Phone size={20} /></div>
                  +966 50 819 2851
                </a>
              </div>
            </div>
            <div className="space-y-6 text-gray-500 text-sm">
              <h4 className="font-bold text-white text-xl">Sale Terms</h4>
              <p>Transfer is handled via certified escrow agents at Atom.com. Lease-to-own options available upon request.</p>
              <div className="flex gap-4">
                 <div className="px-3 py-1 border border-white/10 rounded text-[10px] uppercase tracking-widest font-bold">Dot AI Extension</div>
                 <div className="px-3 py-1 border border-white/10 rounded text-[10px] uppercase tracking-widest font-bold">Fintech Niche</div>
              </div>
            </div>
          </div>
          <div className="text-center text-gray-700 text-xs border-t border-white/5 pt-10">
            © 2026 BANKPRIME.AI. ALL RIGHTS RESERVED. DESIGNED FOR PREMIUM ACQUISITION.
          </div>
        </div>
      </footer>
    </div>
  );
}