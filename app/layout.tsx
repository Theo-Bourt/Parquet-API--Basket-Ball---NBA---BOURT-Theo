import type { Metadata } from "next";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Parquet — la NBA en un coup d'œil",
    template: "%s · Parquet",
  },
  description: "Équipes, résultats et joueurs NBA, en français et sur tous les écrans.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className="flex min-h-svh flex-col antialiased">
        <Intro />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:text-stone-900 focus:p-2"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:py-10">
          {children}
        </main>
        <footer className="bg-stone-900 py-4 text-center text-sm text-stone-300">
          Données :{" "}
          <a href="https://www.balldontlie.io" className="underline hover:text-orange-400">
            balldontlie.io
          </a>{" "}
          · Projet étudiant EPSI
        </footer>
      </body>
    </html>
  );
}
