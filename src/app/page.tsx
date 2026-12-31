import { prisma } from "@/lib/prisma";
import { addCustomer, deleteCustomer } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold tracking-tight">Mini CRM (CI/CD)</h1>

        <form
          action={addCustomer}
          className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-zinc-900 p-4 rounded-xl border border-zinc-800"
        >
          <input
            name="name"
            placeholder="Ad Soyad"
            required
            className="bg-zinc-800 px-3 py-2 rounded-lg text-sm outline-none"
          />
          <input
            name="email"
            type="email"
            placeholder="E-posta"
            required
            className="bg-zinc-800 px-3 py-2 rounded-lg text-sm outline-none"
          />
          <input
            name="phone"
            placeholder="Telefon"
            className="bg-zinc-800 px-3 py-2 rounded-lg text-sm outline-none"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 font-medium py-2 rounded-lg text-sm transition cursor-pointer"
          >
            Müşteri Ekle
          </button>
        </form>

        <div className="space-y-3">
          {customers.length === 0 ? (
            <p className="text-zinc-500 text-sm">Henüz müşteri yok.</p>
          ) : (
            customers.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between bg-zinc-900 p-4 rounded-xl border border-zinc-800"
              >
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-zinc-400">
                    {c.email} {c.phone ? `• ${c.phone}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {c.status}
                  </span>
                  <form action={deleteCustomer}>
                    <input type="hidden" name="id" value={c.id} />
                    <button
                      type="submit"
                      className="text-xs text-red-400 hover:text-red-300 cursor-pointer"
                    >
                      Sil
                    </button>
                  </form>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}