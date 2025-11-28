import Aos from "aos"
import { useEffect } from "react"

function HepaGr8() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/hepa-gr8-syp.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">
                            <span className="text-white bg-orange-500 px-2 rounded-lg">HEPA</span>
                            <span className="text-orange-500"> GR8</span>
                        </h1>
                        <p className="font-medium text-gray-500">An Ayurvedic Propietary Medicine</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Fatty Liver</li>
                                <li>Alcoholic Liver</li>
                                <li>Loss of Appetite</li>
                                <li>Anemia</li>
                                <li>Gastritis</li>
                                <li>Liver Dysfunction</li>
                                <li>Enhance digestion</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per 10ml)
                            </div>
                            <div className="collapse-content">
                                <p>
                                    Bhumiamla 400 mg, Bhringraj 400 mg, Pitpapda 300 mg,
                                    Punarnava 25 mg, Amla 200 mg, Harad 200 mg, Baheda 200 mg, Kalmegh 250 mg,
                                    Daruhaldi 2G0 mg, Kasni 300 mg, Indrayan 100 mg, Amaltas 250 mg, Kutki 50 mg,
                                    Makoy 250 mg, Ghritkumari 100 mg, Stevia base q.s.
                                </p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>As directed by Consultant</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HepaGr8
