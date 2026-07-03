"use client"; // Como é um componente de botão interativo
import { joinEvent } from "@/app/actions";
import { useState } from "react";

export default function JoinButton({ eventId, userId }: { eventId: string, userId?: string }) {
  const [loading, setLoading] = useState(false);

  async function handleJoin() {
    if (!userId) {
      alert("Você precisa estar logado para participar!");
      return;
    }
    
    setLoading(true);
    const result = await joinEvent(eventId, userId);
    setLoading(false);

    if (result.success) {
      alert("Sucesso! Você está confirmado.");
      window.location.reload(); // Atualiza a página para mostrar o novo contador
    } else {
      alert("Erro ao salvar: " + result.message);
    }
  }

  return (
    <button 
      onClick={handleJoin}
      disabled={loading}
      className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-800 transition"
    >
      {loading ? "Processando..." : "Solicitar Acesso"}
    </button>
  );
}