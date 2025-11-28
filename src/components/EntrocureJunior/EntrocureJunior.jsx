import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

function EntrocureJunior() {
    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <>
            <section className="bg-[url('/images/product-bg.svg')] bg-cover">
                <div className="customContainer pt-16 pb-4 lg:pt-28 lg:pb-10 md:pt-24 md:pb-6 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 items-center">
                    <div className="h-[500px] w-full" data-aos="fade-right" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                        <img src="/pngs/entrocure-junior.png" alt="" className="h-full w-full object-contain drop-shadow-[8px_8px_4px_rgba(0,0,0,0.5)]" />
                    </div>
                    <div data-aos="fade-right" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                        <h1 className="font-oswald font-semibold text-4xl mb-2">ENTROCURE JUNIOR</h1>
                        <p className="font-medium text-gray-500">Protection for the first 1000 days.
                            The all-natural, probiotic way.</p>
                        <div className="my-4">
                            <h2 className="font-medium text-xl font-oswald mb-2">Indications</h2>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Acute diarrhea</li>
                                <li>Antibiotic use</li>
                                <li>Allergic disorders</li>
                                <li>IBS/Functional pain</li>
                                <li>Respiratory infections</li>
                                <li>Infant colic</li>
                            </ul>
                        </div>
                        <div className="collapse collapse-plus bg-gray-100 border border-color2">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title text-md font-oswald font-semibold">
                                Each 2 gm sachet contains
                            </div>
                            <div className="collapse-content">
                                <p>Fructooligosaccharide 100 mg,
                                    Probiotic (Blend of Lactobacillus Acidophilus, Lactobacillus Rhamnosus (GG), Bidobacterium
                                    Longum Saccharomyces Boulardii) 2.5 billion spores, Excipients q.s.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default EntrocureJunior
