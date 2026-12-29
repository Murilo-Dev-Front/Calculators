import Searchbar from "./SearchInput"
import Searchbutton from "./SearchButton"

export default function Searchfield () {
    return(
        <nav className="bg-orange w-full border-b-A">
            <article className="flex flex-col items-center">
            <section className="wrap-page flex flex-col md:w-7/12 py-8 md:py-16 md:gap-y-8">
                <h1 className=" max-w-3xl font-black origin-left font-display uppercase text-ink text-4xl md:text-6xl">O que você quer calcular?</h1>
                <div className="flex flex-row gap-x-12">
                    <Searchbar/>
                    <Searchbutton variant="ink">Buscar</Searchbutton>
                </div>
                
            </section>
            </article>
        </nav>
    )
}