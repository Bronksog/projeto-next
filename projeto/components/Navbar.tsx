"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react"; // Tente importar de next-auth/react para evitar conflitos de Server Action

export default function Navbar({ session }: { session: any }) {
  const pathname = usePathname();
  const isEventosPage = pathname === "/eventos";

  return (
    <header className="flex items-center justify-between px-10 py-6 border-b border-zinc-100 bg-white">
      <div className="text-3xl font-black text-red-600 tracking-tighter">ROLÉ!</div>

      {isEventosPage && (
        <div className="flex-1 max-w-md mx-8">
          <input
            type="text"
            placeholder="Busque eventos, bares, páginas..."
            className="w-full px-5 py-2.5 bg-zinc-100 rounded-full text-sm border border-zinc-200 focus:outline-none focus:border-red-600 transition-all"
          />
        </div>
      )}

      <nav className="flex items-center gap-8 font-medium text-sm">
        <Link href="/" className="hover:text-red-600">Home</Link>
        <Link href="/eventos" className={pathname === "/eventos" ? "text-red-600 font-bold" : ""}>Eventos</Link>

        {session?.user && (
          <Link href="/dashboard" className="font-bold text-red-600 hover:text-red-700">
            Dashboard
          </Link>
        )}

        {session?.user ? (
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-zinc-200">
            <img src={session.user.image || ""} alt="Perfil" className="w-8 h-8 rounded-full" />
            <span className="font-bold text-zinc-800">{session.user.name}</span>
          </div>
        ) : (
          <button 
            onClick={() => signIn("google")} 
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Entrar
          </button>
        )}
      </nav>
    </header>
  );
}