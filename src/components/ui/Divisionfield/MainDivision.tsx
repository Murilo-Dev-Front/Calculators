import Financesdivision from "./Finances"
import Work from "./Job"
import Converter from "./Converters"
import Daily from "./Day-to-day"



export default function Maindivision () {
    return(
        <nav className="w-full flex items-center justify-center pt-6">
            <section className="w-10/12 md:w-7/12 flex flex-row gap-x-[1%]">
            <Financesdivision></Financesdivision>
            <section className="w-7/12 flex flex-col gap-y-[2%]">
            <div className="flex flex-row gap-x-[2%]">
                <Work></Work>
                <Converter></Converter>
            </div>
            <div className="flex">
                <Daily></Daily>
            </div>
            </section>
            </section>
        </nav>
    )
}