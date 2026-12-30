import { CALCULATORS } from "@/src/lib/site";

export default function Mostusedsection () {

    return(
        <section className="flex w-7/12">
            <div className="flex flex-col w-full">
                {CALCULATORS.map((calc) => (
        <div key={calc.slug} className="group flex flex-row pt-3 pb-3 border-b-A border-ink font-display font-bold transition-colors duration-300 hover:duration-300 hover:bg-ink hover:text-paper">
          <span className="pl-1 pr-1 flex items-center justify-center min-w-1/12 text-gray-400 text-lg">{calc.numero}</span>
          <h1 className="font-black max-w-4/12 min-w-4/12 text-3xl">{calc.titulo}</h1>
          <p className="flex items-center text-gray-500 min-w-4/12 text-xs group-hover:text-paper">{calc.descricao}</p>
          <p className="flex items-center font-display min-w-2/12 uppercase text-xs">{calc.categoria}</p>
          <span className="flex items-center min-w-1/12 font-display font-black"> →</span>
        </div>
      ))}
            </div>
        </section>
    )
}