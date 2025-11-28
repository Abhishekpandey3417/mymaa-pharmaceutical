import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaavCap() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaav-cap.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-bold italic text-4xl mb-2"><span className="text-red-500">MYMAA-</span>V</h1>
                        <p className="font-medium text-gray-500">The complete health protector, Ensures healthy life</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Autoimmune disorder</li>
                                <li>Chronic fatigue Debility</li>
                                <li>post menopausal disorder</li>
                                <li>Osteoporosis</li>
                                <li>Diabetes/Obesity/Dyslipidemia</li>
                                <li>Cardiovascular disorder</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each capsules)
                            </div>
                            <div className="collapse-content">
                                <p>Taurine 500 mg, Soya protein hydrolysate 186.5 mg, L-Leucine 13.45 mg, L-Arginine Hydrochloride 13.28 mg, L-Lysine Hydrochloride 11.07 mg, L-Phenylalanine 9.04 mg, L-Isoleucine 8.25 mg, L-Valine 7.91 mg, L-Threonine 6.38 mg, L-Histidine Hydrochloride 4.35 mg, DL-Methionine 2.2 mg, L-Tryptophan 2.03 mg, Ginseng Extract Powder (Highly concentrated & Standardized, Ginseng Extract Corresponding to 425 mg of Root of Panax Ginseng) 42.5 mg, Vitamin C 40 mg, Vitamin B3 12 mg, Vitmain E 8 mg, Iron 7.5 mg, Magneisum 7.43 mg, Zinc 5 mg, Vitamin B6 1.5 mg, Manganese 1.4 mg, Vitamin B2 1.1 mg, Vitamin B1 1 mg, Vitamin A 600 mcg, Copper 0.5 mg, Calcium Pantothenate 0.4 mg, Folic Acid 0.1 mg, lodine 0.1 mg, Chromium 33 mcg, Biotin* 30 mcg, Selenium 10 mcg, Vitamin D 5 mcg & Cyanocobalamin 1 mcg Softgel Capsules</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaavCap
