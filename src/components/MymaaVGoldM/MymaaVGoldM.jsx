import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaaVGoldM() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaa-v-gold-m.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MYMAA V GOLD M</h1>
                        {/* <p className="font-medium text-gray-500">Naproxen Sodium 500 mg & Domperidone 10 mg Tablets</p> */}
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Optimize male reproductive function</li>
                                <li>Maintain the formation of healthy & active sperm</li>
                                <li>Increase sperm count</li>
                                <li>Improve sperm motility</li>
                                <li>Protect sperm from oxidative damage</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Each film coated tablet contains
                            </div>
                            <div className="collapse-content">
                                <p>Lycopene 10% 4000 mcg, Coenzyme Q10 200 mg, Omega-3 Fatty Acid Providing : Eicosapentaenoic Acid
                                    90mg, Docosahexaenoic Acid 60 mg, Zinc Gluconate (eq. to elemental Zinc) 7.5 mg, Ferrous Gluconate
                                    (eq. to elemental Iron) 5 mg, Manganese Sulphate (eq. to elemental Manganese) 2 mg, Vitamin D3 (as
                                    stabilized) (2000 IU) 50 mcg, Sodium Selenate (eq. to elemental Selenium) 40 mcg, Copper Sulphate
                                    (eq. to elemental Copper) 1 mg, L-Carnitine L-Tartrate 50 mg, L-Arginine 10 mg, L-Glutathione 2.5 mg,
                                    Vitamin C 2 mg, Vitamin B12 80 mg, Vitamin E 10 mg, Ginseng Extract 10 mg, Excipients</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaaVGoldM
