import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MarrowD() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/marrow-d.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">MARROW D</h1>
                        <p className="font-medium text-gray-500">
                            Amino Acids are crucial for
                            child growth and development.
                        </p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Supports growth and development</li>
                                <li>Aids in immune function</li>
                                <li>Promotes bone health</li>
                                <li>Assist wound healing</li>
                                <li>Regulates mood and cognitive function</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Each ml contains (Approx.):
                            </div>
                            <div className="collapse-content">
                                <p>
                                    Vitamin D3 (as Algae) 400 IU, L-Histidine 28 mg, L-Isoleucine 70 mg, L-Leucine 161 mg, L-Lysine 103 mg, L-Methionine 58 mg, L-Phenylalanine 125 mg, L-Threonine 87 mg, L-Tryptophan 17 mg, L-Valine 93 mg, Vitamin B6 1.5 mg, Excipients q.s.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MarrowD
