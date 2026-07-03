"use client";

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [usuarioLogado] = useState({
    nome: "BronksOriginal",
    inicial: "B"
  });

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 flex font-sans">
      
      {/* SIDEBAR FIXED */}
      <aside className="w-64 bg-[#1A0B0E] text-white flex flex-col flex-shrink-0 z-20 shadow-xl">
        <div className="p-6 pt-8">
          <h1 className="text-3xl font-black tracking-tighter uppercase text-red-600">
            ROLÉ!
          </h1>
        </div>

        <div className="px-4 mb-6">
          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-xl border border-white/10">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs font-black uppercase text-white flex-shrink-0">
              {usuarioLogado.inicial}
            </div>
            <span className="text-sm font-bold tracking-tight truncate text-white">
              {usuarioLogado.nome}
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          <a 
            href="/dashboard" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
              pathname === '/dashboard' 
                ? 'bg-red-600 text-white' 
                : 'text-zinc-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            📊 Dashboard
          </a>
          <a 
            href="/dashboard/eventos" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
              pathname.includes('/dashboard/eventos') 
                ? 'bg-red-600 text-white' 
                : 'text-zinc-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            🎫 Eventos
          </a>
        </nav>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-zinc-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <span className="font-bold text-zinc-800 text-sm">Painel do Produtor</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 font-bold text-sm">+</button>
            <button className="w-8 h-8 flex items-center justify-center">↗</button>
            <button className="w-8 h-8 flex items-center justify-center">⚙️</button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>

    </div>
  );
}