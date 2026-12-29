export default function Converter () {
    return(
        <div className="bg-paper w-full border-A gap-y-20 border-ink border-solid cursor-pointer h-full flex flex-col items-center hover:bg-ink hover:text-paper duration-500 transition-all hover:duration-500">
            <h1 className="font-display text-3xl uppercase font-black">Conversor</h1>
            <div className="flex flex-row cursor-pointer">
            <p className="cursor-pointer text-sm">Medidas, peso, temperatura.</p>
            </div>
        </div>
    )
}