import Link from "next/link";

export default function HomePage() {
  return (
      <main className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 sm:p-12">
        <span className="inline-block rounded-full border border-indigo-500/40 bg-indigo-950/70 px-3 py-1 text-xs font-semibold text-indigo-300">
          GameProposer • Játékkezelő és ajánló
        </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Találd meg a következő kedvenc játékodat műfaj és platform alapján
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Böngéssz a játék-katalógusban, szűrj műfajra, platformra és értékelésre,
            állítsd be a kedvenc műfajaidat a profilodon, és rendezd saját listákba a játékokat.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
                href="/games"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Játék-katalógus megnyitása
            </Link>
            <Link
                href="/profile"
                className="rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700"
            >
              Kedvenc műfajok beállítása
            </Link>
            <Link
                href="/login"
                className="rounded-lg border border-slate-800 bg-slate-950 px-5 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white"
            >
              Belépés / Regisztráció
            </Link>
          </div>
        </div>
      </main>
  );
}