import Mostusedsection from "./MostUsedSection"

export default function Mostused () {
    return(
    <nav className="w-full flex flex-col items-center">
        <div className="w-7/12 pt-5 pb-3 border-b-A border-ink">
            <h1 className="font-display font-black uppercase text-ink text-5xl">Mais usadas</h1>
        </div>
        <Mostusedsection></Mostusedsection>
    </nav>
    )
}