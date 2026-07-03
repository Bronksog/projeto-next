export default function DashboardHome() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold text-white flex items-center gap-2">
        📊 Resumo do Painel
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Total de Eventos</p>
          <p className="text-4xl font-black text-white mt-2">1</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Visualizações</p>
          <p className="text-4xl font-black text-white mt-2">1,240</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Vendas</p>
          <p className="text-4xl font-black text-white mt-2">R$ 0,00</p>
        </div>
      </div>
    </div>
  );
}