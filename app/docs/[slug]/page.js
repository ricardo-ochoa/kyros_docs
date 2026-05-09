import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllDocs, getDocBySlug } from "@/lib/docs";
import MarkdownViewer from "@/components/MarkdownViewer";
import DocsSidebar from "@/components/DocsSidebar";
import DocActions from "@/components/DocActions";

export function generateStaticParams() {
  const docs = getAllDocs();

  return docs.map((doc) => ({
    slug: doc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Documento no encontrado | Kyros Docs",
    };
  }

  return {
    title: `${doc.title} | Kyros Docs`,
    description: `Documentación de ${doc.title}`,
  };
}

export default async function DocPage({ params }) {
  const { slug } = await params;

  const docs = getAllDocs();
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  return (
    <main className="flex min-h-screen bg-black">
      <DocsSidebar docs={docs} />

      <section className="flex-1 px-6 py-8 md:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-orange-300"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>

          <div className="mb-4">
            <p className="mb-2 text-sm font-medium text-orange-400">
              Documentación
            </p>

            <h1 className="text-3xl font-bold text-white md:text-5xl">
              {doc.title}
            </h1>
          </div>

          <DocActions
            markdownContent={doc.content}
            title={doc.title}
          />

          <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 md:p-10">
            <MarkdownViewer content={doc.content} />
          </div>
        </div>
      </section>
    </main>
  );
}