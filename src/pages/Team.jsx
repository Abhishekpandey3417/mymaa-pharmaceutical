import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'
import Navbar from "../components/Navbar/Navbar"
import Footer from "../components/Footer/Footer"

function Team() {
    useEffect(() => {
        Aos.init()
        document.title = 'Mymaa Pharmaceuticals Pvt. Ltd.'
    }, [])

    return (
        <>
            <Navbar />
            <main>
                <section>
                    <div className="relative">
                        <video autoPlay muted loop className="h-[500px] w-full object-cover" >
                            <source src="/videos/team-vid.mp4" type="video/mp4" />
                        </video>
                        <div className="bg-[rgb(0,0,0,0.5)] backdrop-blur-[2px] h-full w-full absolute top-0"></div>
                        <div className="absolute text-white top-[55%] left-[50%] translate-x-[-50%] translate-y-[-45%] w-[90%] lg:w-fit" >
                            <p className="font-oswald tracking-widest text-color3" data-aos="fade-right" data-aos-delay="300" data-aos-duration="1000" data-aos-once>MEET OUR TEAM</p>
                            <h1 className="font-light italic text-xl lg:text-3xl md:text-3xl" data-aos="fade-right" data-aos-delay="500" data-aos-duration="1000" data-aos-once>Dedicated Professionals,</h1>
                            <h1 className="font-light italic text-xl lg:text-3xl md:text-3xl" data-aos="fade-right" data-aos-delay="700" data-aos-duration="1000" data-aos-once>Committed to Your Health</h1>
                        </div>
                    </div>
                </section>
                <section className="customContainer">
                    <div className="py-12">
                        <p className="text-gray-500 text-justify">At <strong>Mymaa Pharmaceuticals</strong>, we pride ourselves on having a team of highly skilled and passionate professionals dedicated to providing the best medical products. Our team's expertise spans across various fields to ensure we meet all your health needs with utmost care and precision.</p>
                    </div>
                    <div className="divide-y">
                        {/* <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 py-8 gap-4 items-center">
                            <div className="h-[360px] w-full" data-aos="fade-in" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                                <img src="/images/doctor1.png" className="h-full w-full object-contain" alt="" />
                            </div>
                            <div className="text-gray-500" data-aos="fade-in" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                                <p>As a doctor, my foremost priority is the well-being of my patients. I believe that medicine is not just about treating illnesses but also about understanding the individual behind the symptoms. Every patient has a unique story, and it's our duty as healthcare providers to listen, empathize, and provide personalized care.</p>
                                <p className="mt-4 text-neutral-800 font-semibold text-lg">-Dr. Vaibhav Mishra</p>
                                <p>(MBBS MD DM Cardiology)</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 py-8 gap-4 items-center">
                            <div className="text-right text-gray-500 lg:order-1 order-2" data-aos="fade-in" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                                <p>Medicine is more than a profession to me; it's a calling. From a young age, I was drawn to the field of medicine, inspired by the possibility of making a real difference in people's lives. Throughout my career, I have been fortunate to work with incredible patients and colleagues, each experience shaping my approach to care.</p>
                                <p className="mt-4 font-semibold text-lg text-neutral-800">-Dr. M. N. Pandey</p>
                                <p className="font-semibold">(General Physician)</p>
                            </div>
                            <div className="h-[360px] w-full lg:order-2 order-1" data-aos="fade-in" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                                <img src="/images/doctor2.png" className="h-full w-full object-contain" alt="" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 py-8 gap-4 items-center">
                            <div className="h-[360px] w-full" data-aos="fade-in" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                                <img src="/images/doctor3.png" className="h-full w-full object-contain" alt="" />
                            </div>
                            <div className="text-gray-500" data-aos="fade-in" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                                <p>My journey in medicine began with a simple yet profound desire to help people. Over the years, this passion has only grown stronger. I have always been fascinated by the potential of medical research to transform lives and bring hope to patients and their families. Every new discovery is a step forward in our quest to conquer disease and improve health outcomes.</p>
                                <p className="mt-4 text-neutral-800 font-semibold text-lg">-Dr. A. N. Singh</p>
                                <p className="font-semibold">(General Physician)</p>
                            </div>
                        </div> */}
                        <div>
                            {/* <div>
                                <div className="h-[360px] w-full" data-aos="fade-in" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                                    <img src="/images/doctor5.png" className="h-full w-full object-contain" alt="" />
                                </div>
                                <div className="text-gray-500 text-right" data-aos="fade-in" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                                    <p>My passion for pediatrics stems from a deep love for children and a desire to contribute to their healthy growth and development. Every child is unique, and it's incredibly rewarding to be part of their journey, ensuring they reach their full potential in a healthy and happy way.</p>
                                    <p className="mt-4 text-neutral-800 font-semibold text-lg">-Dr. Gaurv Mishra</p>
                                    <p className="font-semibold">(Child Specialist)</p>
                                </div>
                            </div> */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-1 items-center">
                                <div className="h-[360px] w-full" data-aos="fade-in" data-aos-delay="300" data-aos-duration="800" data-aos-once>
                                    <img src="/images/doctor4.png" className="h-full w-full object-contain" alt="" />
                                </div>
                                <div className="text-gray-500 text-left" data-aos="fade-in" data-aos-delay="500" data-aos-duration="1000" data-aos-once>
                                    <p>Sales, to me, is about more than just numbers and targets. It's about understanding the needs of our clients and ensuring that they have access to the best medical products that can improve patient lives. In the pharmaceutical industry, this means staying informed about the latest advancements and being able to communicate the benefits of our products effectively to healthcare providers and organizations.</p>
                                    <p className="mt-4 text-neutral-800 font-semibold text-lg">-Jaydeep Singh</p>
                                    <p className="font-semibold">(Sales head)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="customContainer py-6 lg:py-16 md:py-12">
                    <div className="bg-color4 flex flex-col items-center justify-center p-4 space-y-8 md:p-10 lg:space-y-0 lg:flex-row lg:justify-between rounded-box">
                        <h1 className="text-3xl text-color1 font-semibold font-oswald leading-tight tracking-wide text-center lg:text-left">Interested in learning about our products?</h1>
                        <a href="/contact" className="px-8 py-3 text-lg font-semibold rounded bg-color1 text-white">Contact now!</a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Team
