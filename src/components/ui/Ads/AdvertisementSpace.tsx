import React from "react";

type AdsFormat = 'banner'  | 'square'

interface AdsSpaceProps {
  format?: AdsFormat;
  slotId?: string
  className?: string;
}

export function AdsSpace ({
    format = 'banner',
    slotId,
    className = '',
}: AdsSpaceProps) {

    const dimensions: Record<AdsFormat, string> = {
    banner: 'min-h-[100px] w-full',
    square: 'min-h-[250px] w-full max-w-[336px]',
  };

  const emDesenvolvimento = !slotId || process.env.NODE_ENV === 'development';

  return (
    <aside
      aria-label="Espaço publicitário"
      className={`
        mx-auto flex flex-col items-center justify-center
        border-2 border-dashed border-tinta/30 bg-papel/50 p-4 text-center
        ${dimensions[format]}
        ${className}
      `}
    >
      {emDesenvolvimento ? (
        <span className="font-mono text-xs uppercase tracking-widest text-suave">
          Espaço reservado para anúncio ({format})
        </span>
      ) : (
        <div data-ad-slot={slotId} />
      )}
    </aside>
  );
}