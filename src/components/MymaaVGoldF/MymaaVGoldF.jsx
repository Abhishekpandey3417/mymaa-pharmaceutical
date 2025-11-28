import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaaVGoldF() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaa-v-gold-f.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MYMAA V GOLD F</h1>
                        {/* <p className="font-medium text-gray-500">L-Carnosine 400mg Syrup</p> */}
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Ovulatory Disorder</li>
                                <li>As an adjuvant in infertility</li>
                                <li>For better IVF outcomes </li>
                                <li>For poor ovarian reserve</li>
                                <li>To reduce the risk of aneuploidy and chromosomal abnormalities</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Each film coated tablet contains
                            </div>
                            <div className="collapse-content">
                                <p>N-Acetyl Cysteine 75 mg, L-Ornithine L-Aspartate 150 mg, L-Carnitine
                                    50 mg, L-Glutathione 25 mg, Co-Enzyme Q10 150 mg, Choline Bitartrate 25 mg, D-Panthenol 5 mg,
                                    Folic Acid 100 mcg, Elemental Zinc 7.5 mg, Vitamin B1 1.1 mg, Vitamin B2 1.3 mg, Vitamin B6 2 mg,
                                    Vitamin B12 1 mcg, Vitamin C 40 mg, Vitamin D 500 IU, Vitamin E 10 mg, Elemental Selenium 40 mcg,
                                    Excipients q.s. </p>
                            </div>
                        </div>
                        {/* <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <div className="space-y-1">
                                <p>800mg in divided dose daily or as directed by Consultant.</p>
                                <p>For effective results, the dosage of L-Carnosine is 400mg B.I.D or 800mg in divided dose.</p>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaaVGoldF
