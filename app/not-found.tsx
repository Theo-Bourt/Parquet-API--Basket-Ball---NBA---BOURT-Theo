import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <p className="mt-2 text-stone-700">Cette équipe ou cette page n&apos;existe pas.</p>
      <Link href="/" className="mt-4 inline-block text-accent underline">
        Retour aux équipes
      </Link>
    </div>
  );
}
