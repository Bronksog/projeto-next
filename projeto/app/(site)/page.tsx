"use client";

import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="bg-[#FDFBF7] text-zinc-950 transition-colors duration-1000 ease-in-out">
      
      {/* 1. HERO */}
      <section className="py-20 px-10 md:px-20 min-h-[80vh] flex items-center">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <h1 className="text-[clamp(5rem,10vw,9rem)] font-black uppercase leading-[0.9] tracking-tighter mb-10">
              O ROLÉ<br/>
              <span className="text-red-600 block mt-2">É SEU.</span>
            </h1>
            <p className="text-2xl text-zinc-700 font-medium max-w-xl mb-12">
              A plataforma definitiva para quem move a cultura. Venda, gerencie e tenha liquidez instantânea na palma da mão.
            </p>
          </div>
          
          {/* Dashboard sem fundo preto, integrado ao layout */}
          <div className="md:col-span-5 flex justify-center items-center">
            <div className="relative w-[320px] h-[600px] rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <Image 
                src="/dashboard-hero.png" 
                alt="Dashboard Interface" 
                fill
                priority
                className="object-cover animate-slow-zoom scale-110" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ESTEIRA */}
      <section className="bg-zinc-950 py-8 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap text-white font-black text-lg uppercase">
          <span>+7 MILHÕES DE EXPERIÊNCIAS VIVIDAS ⚡ +2 MILHÕES DE DOWNLOADS ⚡ PRESENTE EM TODO O BRASIL ⚡ +7 MILHÕES DE EXPERIÊNCIAS</span>
        </div>
      </section>

      {/* 3. SOLUÇÕES */}
      <section className="py-24 px-10 md:px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Produtores", desc: "Infraestrutura completa. Vendeu, recebeu no D0.", icon: "🚀" },
            { title: "Bares & Baladas", desc: "Gestão inteligente de entrada e fidelização.", icon: "🍸" },
            { title: "Atléticas", desc: "Centralize caixa e membros em um lugar só.", icon: "⚡" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 border border-zinc-200 shadow-sm hover:border-red-500 transition-all duration-500">
              <div className="text-4xl mb-6">{item.icon}</div>
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">{item.title}</h3>
              <p className="text-zinc-600 leading-relaxed mb-6">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CTA FINAL */}
      <section className="bg-gradient-to-b from-[#FDFBF7] via-zinc-900 to-zinc-950 px-10 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-[clamp(3rem,8vw,6rem)] font-black uppercase tracking-tighter leading-[0.9] mb-12">
            PRONTO PARA ASSUMIR O <span className="text-red-600">CONTROLE?</span>
          </h2>
          <button className="bg-red-600 text-white px-16 py-8 font-black uppercase tracking-widest text-xl hover:bg-white hover:text-black transition-all">
            CRIAR MINHA CONTA
          </button>
        </div>
      </section>
    </main>
  );
}