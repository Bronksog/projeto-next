"use client";

import React from 'react';

export default function EventosPage() {
  const eventos = [
    { data: "10 JAN - 19:00", cidade: "RECIFE" },
    { data: "31 DEZ - 19:00", cidade: "BALNEÁRIO" },
    { data: "01 ABR - 22:00", cidade: "ACRELÂNDIA" },
    { data: "06 MAI - 20:50", cidade: "PIRACICABA" },
    { data: "23 MAI - 18:17", cidade: "SÃO PAULO" },
    { data: "31 MAI - 00:00", cidade: "PORTO ALEGRE" },
  ];

  return (
    <main className="w-full px-12 py-10 max-w-[1400px] mx-auto">
      
      {/* Título com Raio */}
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-8 flex items-center gap-2 text-zinc-950">
        EVENTOS <span className="text-yellow-400">⚡</span>
      </h1>

      {/* Botões de Filtro */}
      <div className="flex flex-wrap gap-4 mb-12">
        <button className="bg-white text-zinc-950 border border-zinc-200 font-bold text-xs uppercase px-5 py-3 rounded-full flex items-center gap-2 hover:bg-zinc-50 transition shadow-sm">
          📍 TODAS AS CIDADES
        </button>
        <button className="bg-white text-zinc-950 border border-zinc-200 font-bold text-xs uppercase px-5 py-3 rounded-full flex items-center gap-2 hover:bg-zinc-50 transition shadow-sm">
          📅 QUALQUER DATA
        </button>
      </div>

      {/* Grid de Cards Brancos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventos.map((evento, index) => (
          <div 
            key={index} 
            className="bg-white text-zinc-950 rounded-[2rem] p-6 flex items-center gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 min-h-[140px]"
          >
            {/* Thumbnail */}
            <div className="w-20 h-20 bg-zinc-100 rounded-2xl flex-shrink-0" />
            
            {/* Informações */}
            <div className="flex flex-col justify-center">
              <span className="text-red-600 font-black text-base tracking-wide">
                {evento.data}
              </span>
              <span className="bg-zinc-100 text-zinc-400 font-bold text-[10px] tracking-widest px-3 py-1 rounded-full mt-2 w-max uppercase">
                {evento.cidade}
              </span>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}