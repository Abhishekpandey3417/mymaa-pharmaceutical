import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Cuflose() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/cuflose-syrup.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">CUFLOSE SYRUP</h1>
                        <p className="font-medium text-gray-500">
                            Cuflose is completely herbal formulation, consumption show no drowsiness or sedation as it is alcohol free. Best used for diabetics and calorie conscious people.
                        </p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Experts anti-viral actions, prevents virus replications</li>
                                <li>Dilates the bronchioles, eases breathing</li>
                                <li>Reduces inflammation, soothes sore throat</li>
                                <li>Acts as expectorant, relieves mucus</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Composition
                            </div>
                            <div className="collapse-content">
                                <p>
                                    Each 10 ml contains extracts derived from: Tulsi (Ocimum tenuiflorum) (Leaf) Arya Bhishak
                                    100 mg, Yashtimadhu (Glycyrrhiza glabra) (Roof) Arya Bhishak 60 mg, Haridra (Curcuma longa) (Rhizome) Arya Bhishak 50 mg, Sunthi (Zingiber officinale) (Rhizome) Arya Bhishak 10 mg, Vasaka (Justicia adhatoda) (Leaf) Arya Bhishak 60 mg, Brihati (Solanum indicum) (Root) Arya Bhishak 20 mg. Pushkarmool (Inula racemosa) (Root) Arya Bhishak 20 mg, Sugandha Maricha (Piper nigrum) (Fruit) Arya Bhishak 10 mg, Bibhitaki (Terminalia bellirica) (Fruit) Arya Bhishak 20 mg, Ghritkumari (Aloe vera) (Leaf) Arya Bhishak 50 mg, Peppermint (Mentha piperita) (Crystal) Bhava Prakasha 6 mg, Flavoured syrup base q.s.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Cuflose
