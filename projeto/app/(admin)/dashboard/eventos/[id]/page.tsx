import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import JoinButton from "@/components/JoinButton";

export default async function EventDetailsPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const session = await auth();
  
  const event = await prisma.event.findUnique({ 
    where: { id },
    include: {
      _count: {
        select: { participants: { where: { status: "APPROVED" } } }
      }
    }
  });

  if (!event) return <div className="p-10">Evento não encontrado.</div>;

  const count = event._count.participants;

  return (
    <main className="max-w-6xl mx-auto p-6 md:p-12">
      {event.imageUrl ? (
        <img 
          src={event.imageUrl} 
          alt={event.title} 
          className="w-full h-64 md:h-96 object-cover rounded-3xl mb-8 shadow-lg"
        />
      ) : (
        <div className="w-full h-64 md:h-96 bg-zinc-200 rounded-3xl mb-8 flex items-center justify-center text-zinc-500">
          Sem imagem de capa
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="text-4xl md:text-5xl font-black text-zinc-950 tracking-tighter mb-6">
            {event.title}
          </h1>
          
          <div className="flex flex-col gap-4 text-zinc-600 mb-8">
            <p className="flex items-center gap-2 font-medium">
              📅 {new Date(event.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
            </p>
            <p className="flex items-center gap-2 font-medium">
              📍 {event.location}
            </p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-10 border border-zinc-200 rounded-2xl p-6 shadow-sm bg-white">
            <h3 className="font-bold text-lg mb-4">Ingressos</h3>
            
            <div className="bg-zinc-50 border border-dashed border-zinc-300 rounded-xl p-4 text-center mb-4">
              <p className="text-2xl font-black text-zinc-950">{count}</p>
              <p className="text-zinc-500 text-xs uppercase font-bold tracking-widest">Confirmados no ROLÉ</p>
            </div>
            
            {/* Passando o userId da sessão para o botão */}
            <JoinButton eventId={event.id} userId={session?.user?.id} />
          </div>
        </div>
      </div>
    </main>
  );
}