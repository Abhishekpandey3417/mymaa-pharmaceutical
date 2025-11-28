import { useEffect } from "react"
import Aos from "aos"

function Wombcure() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="lg:h-[500px] h-[400px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/Wombcure.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl text-purple-600 mb-2">
                            WOMBCURE
                        </h1>
                        <p className="font-medium text-gray-500">A comprehensive formula for Maternal, Prenatal & Postnatal Health</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Hyperhomocysteinemia</li>
                                <li>Pregnancy Induced Hypertension</li>
                                <li>Intra Uterine Growth Retardation</li>
                                <li>Improves Birth Weight & Immunity</li>
                                <li>Enhances Fetal Growth & Development</li>
                                <li>Prevents Neural Tube Defects</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each softgelatin capsule contains)
                            </div>
                            <div className="collapse-content">
                                <p>Elemental Magnesium 70 mg, Vitamin C 70 mg, Elemental Iron 30 mg. Nicotinamide 20 mg, Elemental Zinc 18 mg. Vitamin B6 10 mg, Vitamin B1 7 mg, Calcium Pantothenate 5 mg. Vitamin B2 3 mg, Folic Acid 1.2 mg. Elemental Manganese 0.5 mg, Elemental Copper 750 mcg, Elemental lodine 120 mcg, Vitamin K1 70 mcg, Elemental Selenium 60 mcg, Vitamin D 25 mcg (1000 IU). Vitamin B12 15 mcg, Excipients q.s.</p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>One tablet daily after any main meal or as directed by th Dietician.
                                Should not be taken with empty stomach.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Wombcure
