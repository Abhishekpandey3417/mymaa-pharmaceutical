import { useEffect } from "react"
import Aos from "aos"

function MyCarnoPlusTab() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="lg:h-[500px] h-[400px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mycarnoplustab.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">
                            MyCarnoPlus
                        </h1>
                        <p className="font-medium text-gray-500">A comprehensive health enhancer for Neuro, Cardio & Cellular Protection</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Oxidative Stress & Cellular Damage</li>
                                <li>Cognitive Decline & Memory Impairment</li>
                                <li>Cardiovascular Disorders</li>
                                <li>Weak Immunity & Fatigue</li>
                                <li>Delayed Recovery & Muscle Weakness</li>
                                <li>Premature Aging</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each film-coated tablet contains)
                            </div>
                            <div className="collapse-content">
                                <p>L-Carnosine ........................................ 200 mg</p>
                                <p>Excipients ............................................ q.s.</p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>One tablet daily after any main meal or as directed by the physician or dietician.
                                Do not take on an empty stomach.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MyCarnoPlusTab
