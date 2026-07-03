"use client";

import React from 'react';
import { usePathname } from 'next/navigation';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isEventosPage = pathname === '/eventos';

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-zinc-950 flex flex-col">
      
      {/* HEADER GLOBAL */}
      <header className="w-full bg-white border-b border-zinc-100 h-20 sticky top-0 z-50 px-12">
        <div className="w-full h-full flex items-center justify-between gap-12">
          
          {/* Logo e Input de Busca Condicional */}
          <div className="flex items-center gap-6 flex-1">
            <span className="text-red-600 font-black text-2xl tracking-tighter flex-shrink-0">
              ROLÉ!
            </span>
            
            {isEventosPage ? (
              <div className="flex-grow">
                <input 
                  type="text" 
                  placeholder="Busque eventos, bares, páginas..." 
                  className="w-full bg-zinc-100 text-zinc-700 placeholder-zinc-400 text-sm pl-5 pr-4 py-2.5 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            ) : (
              <div className="flex-grow" />
            )}
          </div>

          {/* Menu de Navegação e Perfil */}
          <div className="flex items-center gap-8 flex-shrink-0">
            <nav className="flex items-center gap-6 text-sm font-bold">
              <a href="/" className={`${pathname === '/' ? 'text-red-600' : 'text-zinc-600'} hover:text-red-600 transition`}>Home</a>
              <a href="/eventos" className={`${pathname === '/eventos' ? 'text-red-600' : 'text-zinc-600'} hover:text-red-600 transition`}>Eventos</a>
              <a href="/dashboard" className="text-zinc-600 hover:text-red-600 transition">Dashboard</a>
            </nav>

            {/* Perfil com Imagem Travada */}
            <div className="flex items-center gap-3 pl-4 border-l border-zinc-200">
              <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden relative flex-shrink-0 border border-zinc-300">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-extrabold text-sm tracking-tight whitespace-nowrap">
                BronksOriginal
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* CONTEÚDO */}
      <div className="flex-1 w-full">
        {children}
      </div>

    </div>
  );
}