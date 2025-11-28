import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MyCarno() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mycarno-plus.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl text-blue-800 mb-2"><span className="text-orange-500">MYCARNO-</span>PLUS</h1>
                        <p className="font-medium text-gray-500">L-Carnosine 400mg Syrup</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Autism Spectrum Disorder</li>
                                <li>Attention Deficit Hyperactivity Disorder</li>
                                <li>Learning disorder</li>
                                <li>Epilepsy</li>
                            </ul>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <div className="space-y-1">
                                <p>800mg in divided dose daily or as directed by Consultant.</p>
                                <p>For effective results, the dosage of L-Carnosine is 400mg B.I.D or 800mg in divided dose.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="customContainer py-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-3 gap-8">
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50 text-gray-500" data-aos="flip-right" data-aos-delay="300" data-aos-duration="1000" data-aos-once>
                            <p>L-Carnosine which is highly concentrated in brain is one of the most powerful antioxidants known as heavy metal scavenger and fights mitochondrial dysfunction by releiving oxidative stress cause by accumulation of free radicals in cells.</p>
                        </div>
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50 text-gray-500" data-aos="flip-right" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                            <p>L-Carnosine enhances frontal lobe function in your brain abd acts as a neuroprotectant.</p>
                        </div>
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50 text-gray-500" data-aos="flip-right" data-aos-delay="700" data-aos-duration="1000" data-aos-once>
                            <p>L-Carnosine reduces  the accumulation of b-amyloid plaque which plays a role in cognitive dysfunction and Alzheimer's.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MyCarno
