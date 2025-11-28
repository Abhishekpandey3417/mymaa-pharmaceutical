import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MyoglobinFDrop() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/myoglobin-f.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MYOGLOBIN F</h1>
                        <p className="font-medium text-gray-500">
                            More than just iron. It's the complete drop for better blood.
                        </p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Energy and vitality</li>
                                <li>Brain and nerve health</li>
                                <li>Support for red blood cell and hemoglobin</li>
                                <li>Immune system support: Provides zinc and vitamin c, which are important for immune function.</li>
                                <li>Improved iron absorption: Vitamin C is included to enhance the body's absorption of iron.</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Composition (Approx. Values)
                            </div>
                            <div className="collapse-content">
                                <p>Each ml contains: Iron 10 mg, Vitamin C 12 mg, Zinc 1.5 mg, Folic Acid 100 mcg, Excipients q.s.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MyoglobinFDrop
