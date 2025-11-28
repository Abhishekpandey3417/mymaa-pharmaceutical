import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Myoglobin() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/myoglobin.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-bold text-4xl mb-2 italic text-red-500">MYOGLOBIN</h1>
                        <p className="font-medium text-gray-500">Most valued Iron till date</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-outside ps-4 space-y-1">
                                <li>Super Hematinic</li>
                                <li>Better immunity</li>
                                <li>Iron deficiency Anaemia</li>
                                <li>Nutritional deficiency Anaemia</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per 5ml)
                            </div>
                            <div className="collapse-content">
                                <p>Essential Vitamins: D-Panthenol (Vitamin B5) 2.5 mg, Riboflavin (Vitamin B2) 0.75 mg, Pyridoxine Hydrochloride (Vitamin B6) 0.75 mg, Thiamine Hydrochloride (Vitamin B1) 0.75 mg, Folic Acid (Vitamin B9) 400 mcg, Methylcobalamin (Vitamin B12) 500 mcg, Biotin (Vitamin B7) 10 mcg with Essential Minerals: Ferrous Ascorbate Eq. to Elemental Iron 30 mg Syrup</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Myoglobin
