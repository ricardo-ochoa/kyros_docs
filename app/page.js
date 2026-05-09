import Link from "next/link";
import { ArrowRight, FileText, Layers, Code2 } from "lucide-react";
import { getAllDocs } from "@/lib/docs";

export default function HomePage() {
  const docs = getAllDocs();

  return (
    <main className="min-h-screen bg-black">
      <section className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center overflow-hidden px-6 py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.12),transparent_30%)]" />

        <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
          <FileText size={16} />
          Documentación para software y proyectos
        </div>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-white md:text-7xl">
          Kyros Docs
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
          Una plataforma sencilla y elegante para escribir documentación en
          Markdown y mostrarla correctamente en la web usando Next.js.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/docs/introduccion"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-black transition hover:bg-orange-400"
          >
            Ver documentación
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6">
            <FileText className="mb-4 text-orange-400" />
            <h3 className="mb-2 font-bold text-white">Markdown</h3>
            <p className="text-sm leading-6 text-neutral-400">
              Escribe documentación usando archivos `.md` fáciles de editar.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6">
            <Layers className="mb-4 text-orange-400" />
            <h3 className="mb-2 font-bold text-white">Organización</h3>
            <p className="text-sm leading-6 text-neutral-400">
              Divide tu documentación por secciones, módulos, proyectos o APIs.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6">
            <Code2 className="mb-4 text-orange-400" />
            <h3 className="mb-2 font-bold text-white">Código</h3>
            <p className="text-sm leading-6 text-neutral-400">
              Muestra bloques de código, tablas, listas y contenido técnico.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">
            Secciones disponibles
          </h2>

          <div className="grid gap-3 md:grid-cols-3">
            {docs.map((doc) => (
              <Link
                key={doc.slug}
                href={`/docs/${doc.slug}`}
                className="rounded-xl border border-neutral-800 bg-neutral-950/80 p-4 text-neutral-300 transition hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-300"
              >
                {doc.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}