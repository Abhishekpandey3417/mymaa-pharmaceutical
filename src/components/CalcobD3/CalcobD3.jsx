import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function CalcobD3() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/calcob-d3.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MYMAA V GOLD M</h1>
                        <p className="font-medium text-gray-500">For a Special Journey from Pre-Conception, Pregnancy & Post-Partum</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Pre-eclampsia</li>
                                <li>Intra Uterine Growth Retardation (IUGR)</li>
                                <li>Miscarriage</li>
                                <li>Placental Abruption</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Each film coated tablet contains
                            </div>
                            <div className="collapse-content">
                                <p>Calcium Carbonate 1250 mg (elemental Calcium)
                                    (500 mg), Magnesium Hydroxide 240 mg (elemental Magnesium) (100 mg), Zinc Sulphate Monohydrate 11 mg
                                    (elemental Zinc) (4 mg), Vitamin D3 2000 IU, Methylcobalamin 1500 mcg, L-Methylfolate 1 mg, Pyridoxal-5-
                                    Phosphate 20 mg, Excipients q.s.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CalcobD3
