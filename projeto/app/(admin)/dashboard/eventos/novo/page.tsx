"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NovoEventoPage() {
  const router = useRouter();
  
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [local, setLocal] = useState('');
  const [lotes, setLotes] = useState([
    { nome: 'Pista - 1º Lote', quantidade: 100, preco: '50,00' }
  ]);

  const adicionarLote = () => {
    setLotes([...lotes, { nome: '', quantidade: 100, preco: '0,00' }]);
  };

  const removerLote = (index: number) => {
    if (lotes.length > 1) {
      setLotes(lotes.filter((_, i) => i !== index));
    }
  };

  const atualizarLote = (index: number, campo: string, valor: string) => {
    const novosLotes = [...lotes];
    novosLotes[index] = { ...novosLotes[index], [campo]: valor };
    setLotes(novosLotes);
  };

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome) return alert("Por favor, digite o nome do evento.");

    try {
      // Chame a sua função de salvar no banco aqui se necessário
      console.log("Enviando para o banco:", { nome, descricao, data, hora, local, lotes });
      router.push('/dashboard/eventos');
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => router.push('/dashboard/eventos')} className="text-zinc-400 hover:text-zinc-600 transition text-sm font-bold">
          ← Voltar para Eventos
        </button>
      </div>

      <div>
        <h1 className="text-3xl font-black text-zinc-950 tracking-tight uppercase">
          Criar Novo Evento
        </h1>
        <p className="text-sm text-zinc-500 mt-1">Preencha as informações para salvar no banco.</p>
      </div>

      <form className="space-y-8" onSubmit={handleSalvar}>
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-black text-zinc-800 uppercase tracking-wider border-b border-zinc-100 pb-2">1. Informações Básicas</h2>
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-600 uppercase tracking-wide">Nome do Evento</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex: Baile do Bronks 2026" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-600 uppercase tracking-wide">Descrição</label>
            <textarea rows={4} value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Conte mais sobre as atrações..." className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition font-medium resize-none" />
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-black text-zinc-800 uppercase tracking-wider border-b border-zinc-100 pb-2">2. Quando e Onde</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-600 uppercase tracking-wide">Data do Evento</label>
              <input type="date" value={data} onChange={(e) => setData(e.target.value)} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition font-medium text-zinc-700" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-600 uppercase tracking-wide">Horário de Início</label>
              <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition font-medium text-zinc-700" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-600 uppercase tracking-wide">Local / Endereço</label>
            <input type="text" value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Ex: Bauru, SP" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition font-medium" />
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-2">
            <h2 className="text-sm font-black text-zinc-800 uppercase tracking-wider">3. Ingressos e Lotes</h2>
            <button type="button" onClick={adicionarLote} className="text-xs font-bold text-red-600 hover:text-red-700 uppercase tracking-wider">+ Adicionar Lote</button>
          </div>
          <div className="space-y-3">
            {lotes.map((lote, index) => (
              <div key={index} className="flex gap-3 items-end bg-zinc-50 p-4 rounded-xl border border-zinc-200/60">
                <div className="flex-1 space-y-1.5">
                  <input type="text" placeholder="Nome do Bilhete" value={lote.nome} onChange={(e) => atualizarLote(index, 'nome', e.target.value)} className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500 transition font-medium" />
                </div>
                <div className="w-32 space-y-1.5">
                  <input type="number" value={lote.quantidade} onChange={(e) => atualizarLote(index, 'quantidade', e.target.value)} className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500 transition font-medium" />
                </div>
                <div className="w-36 space-y-1.5">
                  <input type="text" value={lote.preco} onChange={(e) => atualizarLote(index, 'preco', e.target.value)} className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-500 transition font-medium" />
                </div>
                {lotes.length > 1 && (
                  <button type="button" onClick={() => removerLote(index)} className="bg-zinc-100 text-zinc-500 p-2 rounded-lg text-xs font-bold w-8 h-8">✕</button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={() => router.push('/dashboard/eventos')} className="px-6 py-3 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-500 hover:bg-zinc-50 transition uppercase tracking-wider">Cancelar</button>
          <button type="submit" className="px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition shadow-md">Salvar no Banco</button>
        </div>
      </form>
    </div>
  );
}