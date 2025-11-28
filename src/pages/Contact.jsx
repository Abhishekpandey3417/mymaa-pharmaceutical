import { useEffect } from "react"
import Navbar from "../components/Navbar/Navbar"
import Footer from "../components/Footer/Footer"
import Aos from 'aos'
import 'aos/dist/aos.css'

function Contact() {

    useEffect(() => {
        Aos.init()
        document.title = "Mymaa - Contact us"
    }, [])

    return (
        <>
            <Navbar />
            <main>
                <section>
                    <div className="relative">
                        <video autoPlay muted loop className="h-[500px] w-full object-cover" >
                            <source src="/videos/contact-header-vid.m4v" type="video/mp4" />
                        </video>
                        <div className="bg-[rgb(0,0,0,0.5)] backdrop-blur-[2px] h-full w-full absolute top-0"></div>
                        <div className="absolute text-white top-[55%] left-[50%] translate-x-[-50%] translate-y-[-45%] w-[90%] lg:w-fit" >
                            <p className="font-oswald tracking-widest text-color3" data-aos="fade-right" data-aos-delay="300" data-aos-duration="1000" data-aos-once>CONTACT US</p>
                            <h1 className="font-light italic text-xl lg:text-3xl md:text-3xl" data-aos="fade-right" data-aos-delay="500" data-aos-duration="1000" data-aos-once>Reach Out to Us,</h1>
                            <h1 className="font-light italic text-xl lg:text-3xl md:text-3xl" data-aos="fade-right" data-aos-delay="700" data-aos-duration="1000" data-aos-once>Your Partner in Health</h1>
                        </div>
                    </div>
                </section>
                <section className="customContainer py-8 lg:py-20 md:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 items-center">
                        <div className="h-[220px] w-full" data-aos="fade-in" data-aos-delay="300" data-aos-duration="1400" data-aos-once >
                            <img src="/images/contact-1.png" className="h-full w-full object-contain" alt="" />
                        </div>
                        <p className="text-gray-500 text-justify leading-relaxed col-span-2" data-aos="fade-right" data-aos-delay="300" data-aos-duration="1000" data-aos-once>Thank you for your interest in <span className="font-semibold">Mymaa Pharmaceuticals</span>. Whether you have a question about our products, need assistance with an order, or simply want to provide feedback, {`we're`} here to help. Please reach out to us via the following methods:</p>
                    </div>
                </section>
                <hr className="customContainer" />
                <section className="customContainer grid gap-4 grid-cols-1 lg:grid-cols-2 md:grid-cols-2 py-6 lg:py-20 md:py-10">
                    <div className="sm:space-y-8 space-y-4">
                        <div>
                            <h1 className="text-2xl font-semibold font-oswald uppercase mb-4">Get in touch</h1>
                            <div className="space-y-4">
                                <p className="flex items-center">
                                    <i className="fa-solid fa-location-arrow text-color2 text-xl me-4"></i>
                                    <p className="font-medium text-gray-600">L-76, sf-3rd Sector-12, Pratap Vihar, Ghaziabad (201009)</p>
                                </p>
                                <p className="flex items-center">
                                    <i className="fa-solid fa-envelope text-color2 text-xl me-4"></i>
                                    <div className="space-y-1">
                                        <p className="font-medium text-gray-600 text-sm lg:text-[15px] md:text-md tracking-wide">info@mymaapharmaceuticals.com</p>
                                        <p className="font-medium text-gray-600 text-sm lg:text-[15px] md:text-md tracking-wide">mymaapharmaceuticals679@gmail.com</p>
                                    </div>
                                </p>
                            </div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold font-oswald uppercase mb-4">FOLLOW US ON</h1>
                            <div className="space-x-4">
                                <a className="bg-color1 rounded-full size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="https://www.facebook.com/profile.php?id=61565375769924" target="_blank">
                                    <i className="fa-brands fa-square-facebook"></i>
                                </a>
                                <a className="bg-color1 rounded-full size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="#">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                                <a className="bg-color1 rounded-full size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="#">
                                    <i className="fa-brands fa-x-twitter"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <form className="flex flex-col py-6 space-y-6 md:py-0 md:px-6" action="https://api.web3forms.com/submit" method="POST">
                        <input type="hidden" name="access_key" value="117e1df7-e92d-4d4b-864e-2de44f59a80a"></input>
                        <h1 className="text-2xl font-semibold font-oswald uppercase">Contact form</h1>
                        <label className="block space-y-1">
                            <span className="font-medium font-oswald tracking-wide">Full name</span>
                            <input type="text" placeholder="John Doe" name='username' className="bg-gray-200 block w-full px-2 py-1 outline-none rounded-md shadow-sm focus:ring-1 focus:ring-color3 transition-all duration-200" required />
                        </label>
                        <div className='grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 gap-4'>
                            <label className="block space-y-1">
                                <span className="font-medium font-oswald tracking-wide">Mobile</span>
                                <input type="number" placeholder="9876543210" name='mobile' className="bg-gray-200 block w-full px-2 py-1 outline-none rounded-md shadow-sm focus:ring-1 focus:ring-color3 placeholder transition-all duration-200" required />
                            </label>
                            <label className="block space-y-1">
                                <span className="font-medium font-oswald tracking-wide">Email address</span>
                                <input type="email" placeholder="leroy@jenkins.com" name='email' className="bg-gray-200 block w-full px-2 py-1 outline-none rounded-md shadow-sm focus:ring-1 focus:ring-color3 placeholder transition-all duration-200" />
                            </label>
                        </div>
                        <label className="block space-y-1">
                            <span className="font-medium font-oswald tracking-wide">Message</span>
                            <textarea rows="7" name='message' className="bg-gray-200 block w-full px-2 py-1 outline-none rounded-md focus:ring-1 focus:ring-color3 resize-none placeholder transition-all duration-200" placeholder='Your message'></textarea>
                        </label>
                        <button type="submit" className="w-full self-center bg-color3 text-white hover:shadow-xl focus:shadow-inner font-semibold px-8 py-3 text-lg rounded duration-200">
                            SUBMIT
                        </button>
                    </form>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Contact