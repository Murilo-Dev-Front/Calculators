'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/src/lib/site';

 const ROUTES_WITHOUT_HEADER = [''];

export default function Header () {

    const pathname = usePathname();

    if(ROUTES_WITHOUT_HEADER.includes(pathname)){
        return null;
    }
     return (
    <header className="border-b-[3px] border-tinta bg-papel">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-display text-2xl font-black tracking-tight text-tinta uppercase"
        >
          {SITE.name}
        </Link>

        <nav className="hidden gap-6 text-sm font-bold text-tinta md:flex">
          <Link href="/#calculadoras" className="hover:text-laranja transition-colors">
            Calculadoras
          </Link>
          <Link href="/#financas" className="hover:text-laranja transition-colors">
            Finanças
          </Link>
          <Link href="/#trabalho" className="hover:text-laranja transition-colors">
            Trabalho
          </Link>
          <Link href="/#conversores" className="hover:text-laranja transition-colors">
            Conversores
          </Link>
        </nav>
      </div>
    </header>
  );
}