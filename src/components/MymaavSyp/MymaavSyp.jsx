import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaavSyp() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaav-syp.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-bold italic text-4xl mb-2"><span className="text-red-500">MYMAA-</span>V</h1>
                        <p className="font-medium text-gray-500">Distinction in promoting family's Health</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Degenerative disease</li>
                                <li>Impaired digestion</li>
                                <li>General Debility</li>
                                <li>Weakness & Fatigue</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per 15ml)
                            </div>
                            <div className="collapse-content">
                                <p>L-Lysine HCL 15 mg, Niacinamide 1.5 mg, D-Panthenol 1.25 mg, Thiamine HCL 1 mg, Pyridoxine HCL 0.5 mg, Vitamin E Acetate 500 mcg, Riboflavin Sodium Phosphate 130 mcg, Vitamin A Palmitate 94 mcg, Cholecalciferol 2.5 mcg, Cyanocobalamin 0.5 mcg, Zinc Sulphate 22.2 mg, Copper Sulphate 1 mg, Pentahydrate 100 mcg, Potassium Iodide 50 mcg, & Sodium Selenite Pentahydrate e.q. to Selenium 1 mcg</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaavSyp
