"use server";

import { signIn } from "@/lib/auth";

export async function LoginButton() {
  return (
    <form action={async () => { "use server"; await signIn("google"); }}>
      <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
        Entrar
      </button>
    </form>
  );
}