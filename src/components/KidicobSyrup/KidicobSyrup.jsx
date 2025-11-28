import { useEffect } from "react"
import Aos from "aos"

function KidicobSyrup() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="lg:h-[500px] h-[400px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/kidicob-syp.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl text-green-700 mb-2">
                            Kidicob
                        </h1>
                        <p className="font-medium text-gray-500">L-Methylfolate Calcium 1000 mcg, Methylcobalamin 1500 mcg, Pyridoxine 1.5 mg Syrup
                            Pack: 100 ml | Flavour: Orange</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Vitamin B12 and Folate Deficiency</li>
                                <li>Anaemia</li>
                                <li>Growth Retardation</li>
                                <li>Learning Disorders</li>
                                <li>Ulcers and Stomatitis</li>
                                <li>Metabolic Disorders</li>
                                <li>Seizures & Convulsions</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain
                            </div>
                            <div className="collapse-content">
                                <p>L-Methylfolate Calcium (Active Folate – B9)</p>
                                <p>Methylcobalamin (Active Vitamin B12 – B12)</p>
                                <p>Pyridoxine (Vitamin B6 – B6)</p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>As directed by the Physician. For Pediatric & Geriatric Use</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default KidicobSyrup
