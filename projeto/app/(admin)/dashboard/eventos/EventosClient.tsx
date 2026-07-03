"use client";
import { createEvent } from '@/lib/eventActions';

export function EventosClient({ initialEventos }: { initialEventos: any[] }) {
  return (
    <div className="p-8 space-y-6 text-zinc-900">
      <h1 className="text-3xl font-black uppercase">Meus Eventos</h1>

      <form action={async (formData) => {
        await createEvent(formData);
        alert("Evento criado com sucesso!");
      }} className="flex gap-2 bg-zinc-100 p-4 rounded-xl">
        <input name="title" placeholder="Nome" className="border p-2 rounded" required />
        <input name="date" type="date" className="border p-2 rounded" required />
        <input name="location" placeholder="Local" className="border p-2 rounded" required />
        
        {/* NENHUM INPUT DE ORGANIZERID AQUI. O SERVIDOR PEGA DO LOGIN! */}
        
        <button type="submit" className="bg-zinc-950 text-white px-5 py-2 rounded-xl font-bold">
          + CRIAR EVENTO
        </button>
      </form>

      <div className="space-y-4">
        {initialEventos.map((ev) => (
          <div key={ev.id} className="bg-white border border-zinc-200 p-6 rounded-2xl">
            <h2 className="text-xl font-black">{ev.title}</h2>
            <p className="text-zinc-400 text-xs">{ev.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}