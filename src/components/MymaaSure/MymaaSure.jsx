import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaaSure() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaa-sure.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MYMAA SURE</h1>
                        <p className="font-medium text-gray-500">Ultra filt Ultra filtered whey pr ed whey protein pow ein powder
                            with Carbohydrates</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Pregnancy & Lactation</li>
                                <li>General Weakness</li>
                                <li>Convalescence</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Composition (Approx. Values)
                            </div>
                            <div className="collapse-content">
                                <p>Each 100 gm contains : DHA 80 mg, Vitamin A 600 mcg,
                                    Vitamin D 5 mcg, Vitamin E 22 mg, Vitamin C 80 mg, Vitamin B1 1.1 mg, Vitamin B2 2.6 mg,
                                    Niacinamide 14 mg, Pantothenic Acid 6 mg, Vitamin B6 5 mg, Folic Acid 500 mcg, Vitamin
                                    B12 0.5 mcg, Biotin 30 mcg, Iron 27 mg, Calcium 1300 mg, Phosphorus 900 mg, Magnesium
                                    350 mg, Zinc 4.4 mg, Iodine 88 mcg, Selenium 24 mcg, Copper 320 mcg, Sodium 300 mg,
                                    Potassium 550 mcg, Chloride 240 mg
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaaSure
