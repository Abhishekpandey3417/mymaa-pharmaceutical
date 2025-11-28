import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function CureIq() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/cure-iq.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2"><span className="text-red-600">CURE-</span><span className="text-blue-900">IQ</span></h1>
                        <p className="font-medium text-gray-500">A complete Brain booster syrup to help Healthy Growth of Brain function</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Improving memory power</li>
                                <li>Stimulate the brain cognitive function</li>
                                <li>ADHD</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per 10ml)
                            </div>
                            <div className="collapse-content">
                                <ul className="list-disc ps-4">
                                    <li>Fish Oil Omega 3's 1600mg</li>
                                    <li>EPA 800mg</li>
                                    <li>DHA 600mg</li>
                                    <li>Alpha Linolenic Acid (ALA) 200mg</li>
                                    <li>Omega 6's 500mg</li>
                                    <li>Omega 9's 500mg</li>
                                    <li>GLA 170mg</li>
                                    <li>OA 400mg</li>
                                    <li>Folic acid 200mcg</li>
                                    <li>Calcium Citrate 100mg</li>
                                    <li>Vitamin C 25mg</li>
                                    <li>Vitamin E 10mg</li>
                                    <li>Vitamin A 600mcg</li>
                                    <li>Vitamin D3 10mcg(400 IU)</li>
                                </ul>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>5ml to 10ml daily for 2 to 4 years or as directed by Consultant</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CureIq
