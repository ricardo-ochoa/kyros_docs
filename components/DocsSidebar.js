import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function DocsSidebar({ docs }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-neutral-800 bg-black p-6 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-xl bg-orange-500/10 p-2 text-orange-400">
          <BookOpen size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">Kyros Docs</h2>
          <p className="text-sm text-neutral-400">Documentación técnica</p>
        </div>
      </div>

      <nav className="space-y-2">
        {docs.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="block rounded-lg px-3 py-2 text-sm text-neutral-300 transition hover:bg-orange-500/10 hover:text-orange-300"
          >
            {doc.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}