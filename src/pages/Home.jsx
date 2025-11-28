import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import HeroSection from '../components/HeroSection/HeroSection'
import WhyChooseUs from '../components/WhyChooseUs/Whychoose'
import KeyStatistics from '../components/KeyPerformance/Keyperformance'
import SpecialtySelector from '../components/SpecialitySelector/Specialityselector'
import PatientTestimonialSlider from '../components/Patientsay/PatientSay'
import Footer from '../components/Footer/Footer'
import Aos from 'aos'
import 'aos/dist/aos.css'

function Home() {
    useEffect(() => {
        Aos.init()
        document.title = 'Mymaa Pharmaceuticals Pvt. Ltd.'
    }, [])

    return (
        <>
           <Navbar/>
            <main>
                <HeroSection />
                
                <section className='customContainer relative'>
                    <div className='absolute top-[-60px] divide-x grid grid-cols-1 lg:frid-cols-3 md:grid-cols-3 gap-4 bg-white border-t-[4px] border-b-[1px] border-t-color1 shadow-md'>
                        <div className='px-6 py-8' data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000" data-aos-once>
                            <div className='h-[80px] mb-4'><img src="/icons/technology.png" className='h-full w-full object-contain' alt="" /></div>
                            <h2 className='font-oswald text-lg font-semibold mb-2'>PROPRIETARY TECHNOLOGY</h2>
                            <p className='text-gray-400 text-sm'>Dedicated to providing the best, highly clinically proven products crafted with proprietary technology.</p>
                        </div>
                        <div className='px-6 py-8' data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000" data-aos-once>
                            <div className='h-[80px] mb-4'><img src="/icons/research.png" className='h-full w-full object-contain' alt="" /></div>
                            <h2 className='font-oswald text-lg font-semibold mb-2'>RESEARCH & DEVELOPMENT</h2>
                            <p className='text-gray-400 text-sm'>As a research-driven company, we focus on innovation to deliver effective solutions.</p>
                        </div>
                        <div className='px-6 py-8' data-aos="fade-up" data-aos-delay="600" data-aos-duration="1000" data-aos-once>
                            <div className='h-[80px] mb-4'><img src="/icons/innovative.png" className='h-full w-full object-contain' alt="" /></div>
                            <h2 className='font-oswald text-lg font-semibold mb-2'>
                                INNOVATIVE METHOD</h2>
                            <p className='text-gray-400 text-sm'>Restoring and maintaining health by providing the body with essential substances in the right amounts.</p>
                        </div>
                    </div>
                </section>
                <section className='customContainer mt-[960px] lg:mt-[300px] md:mt-[400px] mb-10'>
                    <div className='grid place-items-center mb-[60px]'>
                        <p className='text-4xl font-oswald font-semibold text-color3'>OUR PRODUCTS</p>
                        <p className='mt-2 text-gray-400 text-sm w-2/3 text-center'>Mymaa Pharmaceuticals offers affordable supplements designed to enhance your life. Our products aim to improve health and vitality, optimize mental performance, and boost brain activity.</p>
                    </div>

                    <div className='grid place-items-center gap-8'>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[290px] w-full'>
                                <img src="/images/cure-iq.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>CURE-IQ</p>
                                <p className='text-gray-400 text-sm'>Fifth generation Omega-3 fatty acid. Increases good cholestrol level and reduces tryglycerite and fat level in the child blood. Support brain development.</p>
                                <div className='mt-6'>
                                    <Link to="/product/cureIq" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>

                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>KIDICOB</p>
                                <p className='text-gray-400 text-sm'>A nutritious blend of L-Methylfolate, Methylcobalamin, and Pyridoxine that supports brain development, red blood cell formation, and overall growth. Helps prevent anaemia, vitamin deficiencies, and fatigue, promoting healthy metabolism and vitality in children.</p>
                                <div className='mt-6'>
                                    <Link to="/product/kidicob-syrup" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/kidicob-syp.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>

                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[290px] w-full'>
                                <img src="/images/entrocure-24.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>CAPSULES</span>
                                <p className='font-oswald font-bold text-4xl my-4'>ENTROCURE-24</p>
                                <p className='text-gray-400 text-sm'>This supplement is intended to reduce post-operative sepsis risk, speed up wound healing, lower antibiotic-associated diarrhea occurrence, and boost immune function. It supports recovery and overall health by enhancing immunity, particularly beneficial during healing and infection-prone periods.</p>
                                <div className='mt-6'>
                                    <Link to="/product/entrocure24" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>

                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYCARNO-PLUS</p>
                                <p className='text-gray-400 text-sm'>A comprehensive health enhancer formulated with L-Carnosine, known for its powerful antioxidant and cell-protective properties. Mycarno-Plus® supports optimal neuro and cardiovascular function, helps reduce cholesterol, and strengthens the immune system.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mycarnoPlusTablets" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mycarno-plus-tablets.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>

                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[290px] w-full'>
                                <img src="/images/mycarno-plus.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYCARNO-PLUS</p>
                                <p className='text-gray-400 text-sm'>Carnoshine has a number of benefitial antioxidant properties. L-CARNOSHINE 400mg is used in improving Congnitive function, (ADHD) and such as proper functioning and development of the Heart, Muscles, Brain and other organs.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mycarnoPlus" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>CAPSULES</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYMAA-V</p>
                                <p className='text-gray-400 text-sm'>A comprehensive health enhancer that boosts antioxidant activity, lowers cholesterol, supports neuro and cardiovascular health, strengthens the immune system, aids recovery and growth, and combats premature aging.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaaVcaps" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mymaa-v-cap.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[290px] w-full'>
                                <img src="/images/mymaa-v-syp.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYMAA-V</p>
                                <p className='text-gray-400 text-sm'>This supplement enhances intestinal calcium absorption, crucial for children’s strong bones and teeth, and improves the body's resistance to stress. It positively affects energy levels and appetite, promotes bone mineral density, and maintains healthy connective tissue. Additionally, it accelerates wound healing, boosts the immune system, and prevents free radical damage.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaaVsyp" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MY-OMEGA 3</p>
                                <p className='text-gray-400'>Asia's first Omega 3 supplement in emulsion.</p>
                                <p className='text-gray-400 text-sm'>4001 Q3 helps maintain blood Calcium, Phosphorus level and the minera.</p>
                                <div className='mt-6'>
                                    <Link to="/product/myOmega" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/my-omega.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/mynerve-cd3.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYNERVE-CD3</p>
                                <p className='text-gray-400 text-sm'>This supplement targets diabetic complications by reducing inflammation, restoring vascular function, and promoting nerve regeneration. It improves Epidermal Nerve Fiber Density (ENFD), significantly alleviating diabetic peripheral neuropathy (DPN), and enhances diabetic wound healing while lowering HbA1c levels for better glucose control.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mynerveCd3" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYOGLOBIN</p>
                                <p className='text-gray-400 text-sm'>These supplements are designed to boost immunity and address iron deficiency anemia and nutritional deficiencies effectively, providing essential nutrients like iron, vitamins C, D, B12, and folic acid to support overall health and combat specific deficiencies.</p>
                                <div className='mt-6'>
                                    <Link to="/product/myoglobin" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/myoglobin-syp.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/myzyme-syp.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYZYME</p>
                                <p className='text-gray-400 text-sm'>The supplements are designed to alleviate digestive issues such as indigestion, flatulence, gastric trouble, stomach fullness, and dyspepsia. They also support conditions related to pancreatic health, complications with starch digestion, and chronic stomach illnesses.</p>
                                <div className='mt-6'>
                                    <Link to="/product/myzyme" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        {/*  */}
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>HEPA-GR8</p>
                                <p className='text-gray-400 text-sm'>Hepa-GR8 is an Ayurvedic proprietary syrup designed to promote a strong and healthy liver. Enriched with potent herbal ingredients like Bhumiamla, Bhringraj, Amla, and more, this 100% Ayurvedic formula supports recovery and boosts overall health by enhancing immunity.</p>
                                <div className='mt-6'>
                                    <Link to="/product/hepaGr8" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/hepa-gr8-syp.png" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/myoglobin-f-cap.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYOBOLIN-F</p>
                                <p className='text-gray-400 text-sm'>Myoglobin-F™ is a comprehensive formula enriched with essential nutrients like Ferrous Ascorbate, Folic Acid, Methylcobalamin, Biotin, and Calcium Pantothenate. These ingredients are specially designed to boost red blood cell production, enhance hemoglobin levels, and support overall health.</p>
                                <div className='mt-6'>
                                    <Link to="/product/myoglobinF" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>PLATIGOOD</p>
                                <p className='text-gray-400 text-sm'>Platigood is a 100% Ayurvedic tablet formulated with Papaya Leaf, Giloy, Goat Milk Powder, and Kiwi Extract. It boosts immunity, aids recovery from dengue and malaria, and combats viral and bacterial infections. Dosage: 3 tablets twice daily or as directed by a physician.</p>
                                <div className='mt-6'>
                                    <Link to="/product/platigood" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/platigood-tabs.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/wombcure-caps.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>CAPSULES</span>
                                <p className='font-oswald font-bold text-4xl my-4'>WOMBCURE</p>
                                <p className='text-gray-400 text-sm'>Wombcure™ Softgel Capsules provide a balanced blend of 17 essential vitamins and minerals to support maternal, prenatal, and post-natal health. It aids fetal growth, boosts immunity, prevents neural tube defects, and helps manage pregnancy-related conditions like hypertension and growth retardation.</p>
                                <div className='mt-6'>
                                    <Link to="/product/wombcure" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>

                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>Mymaa V Gold F</p>
                                <p className='text-gray-400 text-sm'>Improves the efftiveness of infertility treatment in females.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaa-v-gold-f" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mymaa-v-gold-f-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/goodhep-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLET</span>
                                <p className='font-oswald font-bold text-4xl my-4'>GOODHEP 150/300</p>
                                <p className='text-gray-400 text-sm'>Trusted choice in Cholestatic Liver Disease (CLD).</p>
                                <div className='mt-6'>
                                    <Link to="/product/goodhep" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>Mymaa V Gold M</p>
                                <p className='text-gray-400 text-sm'>
                                    Support reproductive wellness and sperm vitality.
                                </p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaa-v-gold-m" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mymaa-v-gold-m-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/calcob-d3-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLET</span>
                                <p className='font-oswald font-bold text-4xl my-4'>CALCOB D3</p>
                                <p className='text-gray-400 text-sm'>
                                    For a special journey from Pre-conception pregnancy and post conception to postpartum.
                                </p>
                                <div className='mt-6'>
                                    <Link to="/product/calcob-d3" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>SACHET</span>
                                <p className='font-oswald font-bold text-4xl my-4'>ENTROCURE JUNIOR</p>
                                <p className='text-gray-400 text-sm'>Protection for the first 1000 day. The all-natural, probiotic way.</p>
                                <div className='mt-6'>
                                    <Link to="/product/entrocure-junior" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/entrocure-junior-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/mymaa-sure-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>PROTEIN POWDER</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYMAA SURE</p>
                                <p className='text-gray-400 text-sm'>
                                    Ultra filtered Whey Protein power with carbohydrates.
                                </p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaa-sure" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>BABY DROPS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYOGLOBIN F</p>
                                <p className='text-gray-400 text-sm'>
                                    More than just Iron. It is the complete drop for better blood.
                                </p>
                                <div className='mt-6'>
                                    <Link to="/product/myoglobin-f-drop" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/myoglobin-f-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/cuflose-syrup-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>COUGH SYRUP</span>
                                <p className='font-oswald font-bold text-4xl my-4'>CUFLOSE</p>
                                <p className='text-gray-400 text-sm'>Completely herbal formulation of 11 potent herbs, effectively relieves cough of all etiology without drowsiness or dizziness. Delicious in taste and well accepted by adults and children.</p>
                                <div className='mt-6'>
                                    <Link to="/product/cuflose" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYMAA V FORTE</p>
                                <p className='text-gray-400 text-sm'>Nutrition for vibrant life.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mymaa-v-forte" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mymaa-v-forte-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid gap-4 grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='h-[292px] w-full'>
                                <img src="/images/marrow-d-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                            <div className='col-span-2 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>DROPS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MARROW-D</p>
                                <p className='text-gray-400 text-sm'>Amino Acids are crucial for child growth and development.</p>
                                <div className='mt-6'>
                                    <Link to="/product/marrow-d" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                        </div>
                        <div className='w-full lg:w-3/4 grid grid-cols-1 lg:grid-cols-3 items-center' data-aos="fade-right" data-aos-delay="300" data-aos-duration="600" data-aos-once>
                            <div className='col-span-2 order-2 lg:order-1 px-6 py-8'>
                                <span className='bg-color1 text-white text-sm px-3 py-1 rounded-badge'>TABLETS</span>
                                <p className='font-oswald font-bold text-4xl my-4'>MYNADOM</p>
                                <p className='text-gray-400 text-sm'>Don't let Migraine disrupt your life.</p>
                                <div className='mt-6'>
                                    <Link to="/product/mynadom" className='bg-transparent text-color3 border-2 border-color3 font-medium py-2 px-4 rounded-btn hover:bg-color3 hover:text-white duration-200'>more info...</Link>
                                </div>
                            </div>
                            <div className='h-[300px] w-full order-1 lg:order-2'>
                                <img src="/images/mynadom-bg.jpg" className='h-full w-full object-contain z-[20] rounded-sm' alt="" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-color4 text-neutral-800">
                    <div className="customContainer px-4 py-12 mx-auto">
                        <div className="grid gap-4 sm:grid-cols-12">
                            <div className="col-span-12 sm:col-span-3">
                                <div className="text-center sm:text-left mb-14 before:block before:w-24 before:h-3 before:mb-5 before:rounded-md before:mx-auto sm:before:mx-0 before:bg-color1">
                                    <h3 className="text-4xl font-semibold font-oswald">Why choose us</h3>
                                </div>
                            </div>
                            <div className="relative col-span-12 px-4 space-y-6 sm:col-span-9">
                                <div className="col-span-12 space-y-12 relative px-4 sm:col-span-8 sm:space-y-8 sm:before:absolute sm:before:top-2 sm:before:bottom-0 sm:before:w-0.5 sm:before:-left-3 before:bg-gray-700">
                                    <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-color1">
                                        <h3 className="text-xl font-semibold tracking-wide font-oswald">Quality Assurance</h3>
                                        <p className="mt-3 text-gray-500">We prioritize your health and safety, ensuring all our products undergo strict quality control and are sourced from reputable manufacturers. Our commitment guarantees top-standard, effective medications and medical products.</p>
                                    </div>
                                    <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-color1">
                                        <h3 className="text-xl font-semibold tracking-wide font-oswald">Expert Support</h3>
                                        <p className="mt-3 text-gray-500">Our friendly customer service team is ready to help with any questions, orders, or advice you need. Our experts are here to provide the information and support you require.</p>
                                    </div>
                                    <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-color1">
                                        <h3 className="text-xl font-semibold tracking-wide font-oswald">Trust and Reliability</h3>
                                        <p className="mt-3 text-gray-500">With years of experience in the medical supply industry, we've earned a reputation for reliability and trust. Customers return for our consistent quality, exceptional service, and commitment to their well-being. Your health is our priority, and we strive to earn your trust daily.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <hr className='customContainer' />
                <section className="text-gray-100">
                    <div className="customContainer p-6 space-y-6 text-center lg:p-8 lg:space-y-8">
                        <h2 className="text-3xl text-color3 font-oswald ">Visit us on the Marketplace</h2>
                        <div className="grid grid-cols-3 lg:grid-cols-6 md:grid-cols-6 gap-8 items-center">
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="300" data-aos-duration="500" data-aos-once>
                                <img src="/icons/amazon.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="400" data-aos-duration="500" data-aos-once>
                                <img src="/icons/flipkart.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="500" data-aos-duration="500" data-aos-once>
                                <img src="/icons/netmeds.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="600" data-aos-duration="500" data-aos-once>
                                <img src="/icons/pharmeasy.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="700" data-aos-duration="500" data-aos-once>
                                <img src="/icons/apollo.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                            <div className='h-[60px] w-full' data-aos="zoom-in" data-aos-delay="800" data-aos-duration="500" data-aos-once>
                                <img src="/icons/1mg.png" alt="" className='h-full w-full object-contain grayscale hover:grayscale-0 hover:scale-105 duration-200' />
                            </div>
                        </div>
                    </div>
                </section>
                {/* <section>
                </section> */}
                <section className="md:py-32 sm:py-16 py-8 px-4">
                    <div className="container max-w-5xl mx-auto">
                        <div className="rounded-xl overflow-hidden border bg-color2 text-card-foreground shadow-sm flex flex-col justify-between md:flex-row">
                            <div className="p-6 md:max-w-96">
                                <div className="mb-2 flex items-center gap-2">
                                    <h4 className="text-2xl font-bold">Advancing Healthcare Through Innovation</h4>
                                </div>
                                <p className="text-zinc-600">
                                    We invest in cutting-edge research and technologies to create life-changing treatments and ensure a healthier tomorrow.
                                </p>
                                <Link to="/contact"
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-zinc-900 text-white hover:bg-zinc-900/90 h-10 px-4 py-2 mt-8">
                                    Get Started
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        className="lucide lucide-arrow-right ml-2 size-4">
                                        <path d="M5 12h14"></path>
                                        <path d="m12 5 7 7-7 7"></path>
                                    </svg>
                                </Link>
                            </div>
                            <img src="/images/cta-img.jpg" alt="placeholder"
                                className="aspect-video object-cover md:max-w-96" />
                        </div>
                    </div>
                </section>
                <WhyChooseUs/>
                <KeyStatistics/>
                <SpecialtySelector/>
                <PatientTestimonialSlider/>
                
            </main>
            <Footer />
        </>
    )
}

export default Home
