

type VariantButton = 'ink' | 'orange' | 'paper';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: VariantButton;
}

export default function Searchbutton({
  children,
  variant = 'ink',
  className = '',
  ...props
}: ButtonProps) {

   const variantStyles: Record<VariantButton, string> = {
    ink: 'bg-ink text-paper transition-all inline-block duration-300 hover:duration-300 hover:scale-102',
    orange: 'bg-orange text-ink hover:bg-orange/90',
    paper: 'bg-paper text-ink hover:bg-lemon',
      }

    return(
      <button
      className={`
        cursor-pointer border-A border-paper px-6 py-3
        font-display text-sm font-black uppercase tracking-wide
        shadow-duro transition-all duration-150
        active:translate-x-0.5 active:translate-y-0.5 active:shadow-duro-press
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
    )
}