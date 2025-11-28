import Aos from "aos"
import { useEffect } from "react"

function MyoglobinF() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/myoglobin-f-tab.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2 text-red-600">
                            MYOGLOBIN-F
                        </h1>
                        <p className="font-medium text-gray-500">Complete nutrition for the formation of Red blood cell and Hemoglobin</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Promotes the production of Red blood cells.</li>
                                <li>Boosts appetite naturally.</li>
                                <li>Prevents immunity-related problems.</li>
                                <li>Improve iron sellability in the small intestine.</li>
                                <li>Helps with bowel syndromes.</li>
                                <li>Maintain the iron levels in the body.</li>
                                <li>Reduce the symptoms of anemia.</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per 10ml)
                            </div>
                            <div className="collapse-content">
                                <p>
                                    Ferrous Ascorbate Eq. to elemental Iron 100 mg,
                                    Folic Acid 1.5 mg, Methylcobalamin 500 mcg, Biotin 300 mcg, Vitamin B3 25 mg,
                                    Vitamin B6 10 mg, Calcium Pantothenate 6 mg, Vitamin B2 3 mg, Vitamin B1 2 mg, Excipients q.S.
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

export default MyoglobinF
