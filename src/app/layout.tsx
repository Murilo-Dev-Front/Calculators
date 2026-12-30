import type { Metadata } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import Header from "../components/layout/Header";
import "./globals.css";

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['900', '700'],
  variable: '--font-archivo',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-hanken',
});

export const metadata: Metadata = {
  title: 'CalcTudo — Calculadoras Práticas',
  description: 'Calculadoras de finanças, trabalho, conversores e dia a dia.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${hanken.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-limao bg-paper selection:text-tinta">
        <Header/>
        {children}
      </body>
    </html>
  );
};