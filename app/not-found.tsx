import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-10 text-center">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <p className="mt-2 text-stone-200">Cette équipe ou cette page n&apos;existe pas.</p>
      <Link href="/" className="mt-4 inline-block underline hover:text-orange-400">
        Retour aux équipes
      </Link>
    </div>
  );
}
