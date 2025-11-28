import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Myomega() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/my-omega.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold italic text-4xl mb-2 bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">MY-OMEGA 3</h1>
                        <p className="font-medium text-gray-500">The foundation determines future</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Poor lactation</li>
                                <li>Premature delivery</li>
                                <li>Low birth weight</li>
                                <li>Lactose intolerance</li>
                                <li>Improve cognitive functon of brain</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (per ml)
                            </div>
                            <div className="collapse-content">
                                <ul className="list-disc ps-4 space-y-1">
                                    <li>Omega 3 fatty acid 200mg</li>
                                    <li>DHA 100mg</li>
                                    <li>EPA 50mg</li>
                                    <li>Fructo Oligosaccharides 100mg capsules</li>
                                </ul>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>1ml daily for 0 to 2 years or as directed by Consultant</p>
                        </div>
                    </div>
                </div>
            </section>
            <hr className="customContainer" />
        </>
    )
}

export default Myomega
