import Aos from "aos"
import { useEffect } from "react"

function Platigood() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/platigood-tabs.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl text-green-700 mb-2">
                            PLATIGOOD
                        </h1>
                        <p className="font-medium text-gray-500">An Ayurvedic Propietary Medicine</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Dengue</li>
                                <li>Malaria</li>
                                <li>Boost immunity</li>
                                <li>Viral infections</li>
                                <li>Bacterial infections</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each tablet)
                            </div>
                            <div className="collapse-content">
                                <p>Carica Papaya Extract
                                    (Papaya Leaf) 1100 mg, Tinospora Cordifolia Extract (Giloy)
                                    150 mg, Goat Milk Powder (Dugdh) 100mg & Actinidia
                                    Deliciosa Extract (Kiwi Fruit) 50mg Tablets</p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>3 tablets twice a day or as directed by physician</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Platigood
