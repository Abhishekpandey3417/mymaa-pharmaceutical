import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function MymaavGold() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-8 lg:pt-28 lg:pb-16 md:pt-24 md:pb-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/mymaa-v-gold.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2"><span className="text-red-600">MYMAA V </span><span className="text-yellow-400 bg-red-600 px-2 rounded-lg">Gold</span></h1>
                        <p className="font-medium text-gray-500">A complete Brain booster tablets to help Healthy Growth of Brain function</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Non-Alcoholic Fatty liver disorder (NAFLD)</li>
                                <li>Acute and Chronic viral Hepatitis</li>
                                <li>Alcoholic liver diseases</li>
                                <li>Liver Cirrhosis</li>
                                <li>Fatty liver</li>
                                <li>Drug-induced liver toxicity</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each tablet)
                            </div>
                            <div className="collapse-content">
                                <p>
                                    Silymarin extract 140mg,
                                    N-Acetyl Cysteine 75mg,
                                    L-Ornithine L-Aspartate 150mg,
                                    L-Carnitine 50mg,
                                    L-Glutathione 25mg,
                                    Co-Enzyme Q10 10mg,
                                    Choline Bitartrate 25mg,
                                    D-Panthenol 5mg,
                                    Folic acid 100mcg,
                                    Elemaental Zinc 7.5mg,
                                    Vitamin B1 1.1mg,
                                    Vitamin B2 1.3mg,
                                    Vitamin B6 2mg,
                                    Vitamin B12 1mcg,
                                    Vitamin C 40mg,
                                    Vitamin E 10mg,
                                    Vitamin D 500 IU,
                                    Vitamin E 10mg,
                                    Elemental Selenium 40mcg tablets,
                                </p>
                            </div>
                        </div>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Recommend Dose</h2>
                            <p>As directed by Consultant</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MymaavGold
