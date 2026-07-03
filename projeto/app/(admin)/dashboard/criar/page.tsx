import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function CreateEventPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/");

  async function createEvent(formData: FormData) {
    "use server";
    const session = await auth();
    if (!session?.user?.id) return;

    const title = formData.get("title") as string;
    const location = formData.get("location") as string;
    const date = new Date(formData.get("date") as string);

    await prisma.event.create({
      data: {
        title,
        location,
        date,
        organizerId: session.user.id,
      },
    });

    redirect("/dashboard");
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-black mb-6">Criar Novo Evento</h1>
      <form action={createEvent} className="flex flex-col gap-4">
        <input 
          name="title" 
          placeholder="Nome do Evento" 
          className="border border-zinc-200 p-3 rounded-xl w-full" 
          required 
        />
        <input 
          name="location" 
          placeholder="Local do Evento" 
          className="border border-zinc-200 p-3 rounded-xl w-full" 
          required 
        />
        <input 
          type="datetime-local" 
          name="date" 
          className="border border-zinc-200 p-3 rounded-xl w-full" 
          required 
        />
        <button type="submit" className="bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-800">
          Salvar Evento
        </button>
      </form>
    </div>
  );
}