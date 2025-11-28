import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MynerveCd3() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mynerve-cd3.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-bold text-4xl mb-2 text-orange-600"><span className="text-blue-800">MYNERVE-</span>CD3</h1>
                        <p className="font-medium text-gray-500">Live longer, Live better...</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-outside ps-4 space-y-1">
                                <li>Modulates inflammation, restores vascular endothelial dysfunction & promotes angiogenesis</li>
                                <li>Increase Epidermal nerve fiber density (ENFD)- significantly improves DPN</li>
                                <li>Improves diabetic wound healing & reduces HbA1c score1.2.3.</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each tablet)
                            </div>
                            <div className="collapse-content">
                                <p>Calcium Carbonate 500 mg, Alpha Lipoic Acid 200 mg, Benfotiamine 150 mg, Inositol 100 mg, Chromium Picolinate 200 mcg, Pyridoxine Hydrochloride 3 mg, Folic Acid 1.5 mg, Methylcobalamin 1500 mcg & Vitamin D3 1000 IU</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MynerveCd3
