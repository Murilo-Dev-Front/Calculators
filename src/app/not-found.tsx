import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h2>Página não encontrada</h2>
      <p>Não foi possível encontrar a calculadora ou página solicitada.</p>
      <Link href="/">Voltar para o início</Link>
    </div>
  );
}
