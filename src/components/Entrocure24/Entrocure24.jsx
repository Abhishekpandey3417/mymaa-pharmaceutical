import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Entrocure24() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer py-0 pt-16 pb-8 lg:pt-28 lg:pb-20 md:pt-24 md:pb-8 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/entrocure24.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-3"><span className="text-white px-2 rounded-lg bg-gradient-to-r from-indigo-800 to-blue-400">ENTROCURE-24</span></h1>
                        <p className="font-medium text-gray-500">Ensures all round support in conditions like Heart health, Immuity and Infections</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Reduces post operative sepsis</li>
                                <li>Accelarate wound healing</li>
                                <li>Lower the risk of infection</li>
                                <li>Antibiotic associated diarrhoea</li>
                                <li>Boost immunity</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Ingredients contain (each capsules)
                            </div>
                            <div className="collapse-content">
                                <ul className="list-disc ps-4 space-y-1">
                                    <li>Streptococcus Thermophilus 8 billion CFU</li>
                                    <li>Lactobacillus Acidophilus 8 billion CFU</li>
                                    <li>Bifidobacterium Longum 8 billion CFU</li>
                                    <li>Fructo Oligosaccharides 100mg capsules</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <hr className="customContainer" />
            <section>
                <div className="customContainer py-8 lg:py-16 md:py-12">
                    <h3 className="text-center font-oswald font-semibold text-3xl text-color3 tracking-wide">Fortified bacteriotherapy, Favourable outcomes</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-3 gap-8 pt-10">
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50" data-aos="flip-left" data-aos-delay="300" data-aos-duration="1000" data-aos-once>
                            <h4 className="font-oswald text-color1 font-medium text-lg mb-2 tracking-wide">Cholestrol-lowering effect</h4>
                            <div className="text-gray-500 space-y-1">
                                <p>Effective in improving lipid profiles, including the reduction of serum/plasma total cholestrol, LDL-cholestrol and triglycerides.</p>
                                <p>Helps maintain Cardiovascular function and a healthy circulatory system.</p>
                            </div>
                        </div>
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50" data-aos="flip-left" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                            <h4 className="font-oswald text-color1 font-medium text-lg mb-2 tracking-wide">As co prescription</h4>
                            <div className="text-gray-500 space-y-1">
                                <p>Restores coorect balance of natural microflora aftter stress, antibiotic treatment, alcohol use and chemotherapy.</p>
                                <p>Minimizes the ecological damage of intestinal flora and maintains proper immunity and GUT flora.</p>
                            </div>
                        </div>
                        <div className="border p-4 rounded-xl border-color3 bg-gray-50" data-aos="flip-left" data-aos-delay="700" data-aos-duration="1000" data-aos-once>
                            <h4 className="font-oswald text-color1 font-medium text-lg mb-2 tracking-wide">In recurrent and vital infection</h4>
                            <div className="text-gray-500 space-y-1">
                                <p>Increases antioxidant activity, strengthens immunity aand reduces recurrent infection.</p>
                                <p>Maintain intestinal mucosal integrity and arrests diarrhoea, dehydration and vomiting.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Entrocure24
