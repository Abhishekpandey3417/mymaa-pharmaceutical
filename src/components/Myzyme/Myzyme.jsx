import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Myzyme() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/myzyme.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-bold text-4xl mb-2 italic text-green-600">MYZYME</h1>
                        <p className="font-medium text-gray-500">Right dose, Right result...</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-outside ps-4 space-y-1 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2">
                                <li>Indigestion</li>
                                <li>Flatulence</li>
                                <li>Gastric trouble</li>
                                <li>Stomach fullness</li>
                                <li>Dyspepsia</li>
                                <li>Diseases of the Pancreas</li>
                                <li>Complications relating to Starch digestion</li>
                                <li>Chronic illness pertaining to the stomach</li>
                            </ul>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>For adults, 1 teaspoonful immediately after meal.</p>
                            <p>Children above 1 year, half teaspoonful immediatelyafter meal.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Myzyme
