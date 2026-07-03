'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function joinEvent(eventId: string, userId: string) {
  try {
    console.log("Tentando cadastrar: Evento:", eventId, "Usuário:", userId);

    // 1. Verifica se o evento existe
    const eventExists = await prisma.event.findUnique({ where: { id: eventId } });
    if (!eventExists) throw new Error("Evento não encontrado no banco.");

    // 2. Verifica se o usuário existe
    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) throw new Error("Usuário não encontrado no banco.");

    const participant = await prisma.participant.create({
      data: {
        eventId: eventId,
        userId: userId,
        status: "APPROVED"
      }
    });
    
    revalidatePath(`/eventos/${eventId}`);
    return { success: true };
  } catch (error: any) {
    console.error("ERRO DO BANCO:", error.message); 
    return { success: false, message: error.message };
  }
}