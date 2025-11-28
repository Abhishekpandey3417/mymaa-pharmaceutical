import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function GoodHep() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/goodhep.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">GOODHEP 150/300</h1>
                        <p className="font-medium text-gray-500">Ursodeoxycholic Acid 150/300 mg Tablets</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Cholestatic Jaundice</li>
                                <li>Gall Stones</li>
                                <li>Steatosis</li>
                                <li>Chronic Hepatitis</li>
                                <li>Alcoholic Liver Damage</li>
                                <li>Cirrhosis</li>
                            </ul>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <div className="space-y-1">
                                <p>One tablet 2-3 times daily with food or as directed by the Physician.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default GoodHep
