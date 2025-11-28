import { useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Aos from "aos";
import "aos/dist/aos.css";

import { FiEye, FiTarget, FiUser } from "react-icons/fi"; // Icons added

function About() {
  useEffect(() => {
    Aos.init();
    document.title = "Mymaa - About";
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <section>
          <div className="relative">
            <video autoPlay muted loop className="h-[500px] w-full object-cover">
              <source src="/videos/medicine-vid.mp4" type="video/mp4" />
            </video>

            <div className="bg-[rgb(0,0,0,0.5)] backdrop-blur-[2px] h-full w-full absolute top-0"></div>

            <div className="absolute text-white top-[55%] left-[50%] translate-x-[-50%] translate-y-[-45%] w-[90%] lg:w-fit">
              <p
                className="font-oswald tracking-widest text-color3"
                data-aos="fade-right"
                data-aos-delay="300"
                data-aos-duration="1000"
              >
                ABOUT US
              </p>
              <h1
                className="font-light italic text-xl lg:text-3xl md:text-3xl"
                data-aos="fade-right"
                data-aos-delay="500"
                data-aos-duration="1000"
              >
                Empowering Health with Quality Medicines,
              </h1>
              <h1
                className="font-light italic text-xl lg:text-3xl md:text-3xl"
                data-aos="fade-right"
                data-aos-delay="700"
                data-aos-duration="1000"
              >
                Your trusted partner in health and wellness
              </h1>
            </div>
          </div>
        </section>

        <section className="customContainer py-8 lg:py-20 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 gap-8 items-center text-gray-500">
            <div
              className="h-[260px] w-full"
              data-aos="fade-in"
              data-aos-delay="300"
              data-aos-duration="1400"
            >
              <img
                src="/images/about-1.png"
                className="h-full w-full object-contain"
                alt=""
              />
            </div>

            <div
              data-aos="fade-right"
              data-aos-delay="300"
              data-aos-duration="800"
            >
              <h1 className="text-3xl text-color2 font-semibold mb-4 font-oswald">
                Welcome to Mymaa Pharmaceuticals
              </h1>

              <p className="text-justify">
                Mymaa Pharmaceuticals has been dedicated to providing
                high-quality medicinal products to improve health and well-being.
                Our journey began with a simple mission: to make healthcare
                accessible and affordable for everyone.
              </p>

              <div className="flex gap-4 items-center mt-4 divide-x-2">
                <FiUser className="text-color2 h-[50px] w-[50px]" /> 
                <span className="ps-4">
                  <span className="text-xl font-semibold text-neutral-800">
                    Sumit Kumar Mishra
                  </span>
                  <br />
                  <span className="font-oswald tracking-wider">DIRECTOR</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <hr className="customContainer" />

        <section className="w-full mt-10">
          <div className="w-full h-[70px] bg-gradient-to-r from-orange-500 to-orange-400 flex items-center justify-center">
            <FiUser className="text-white h-[40px] w-[40px]" />
          </div>

          <div className="customContainer py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div
              data-aos="fade-right"
              data-aos-delay="300"
              data-aos-duration="900"
              className="text-gray-700"
            >
              <p className="text-orange-600 font-semibold mb-1">Welcome</p>

              <h1 className="text-3xl font-oswald font-semibold mb-4">
                Who we are
              </h1>

              <h2 className="text-lg font-semibold tracking-wide mb-4">
                MYMAA LIFESCIENCES PRIVATE LIMITED
              </h2>

              <p className="leading-relaxed mb-4">
                Mymaa is a Lifesciences company focusing on quality and
                innovation-driven pharmaceuticals and healthcare products...
              </p>

              <p className="leading-relaxed mb-4">
                Mymaa is a division of Finecure Pharmaceuticals Limited...
              </p>

              <p className="leading-relaxed">
                The company offers a wide range of dosage forms including Tablets,
                Capsules, Syrup, Injectables, Ointments, Lotions, Powders and more.
              </p>
            </div>

            <div
              data-aos="fade-left"
              data-aos-delay="300"
              data-aos-duration="900"
              className="w-full h-[380px]"
            >
              <img
                src="/images/stress.png"
                alt="about illustration"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="w-full bg-blue-900 py-8">
            <div className="customContainer grid grid-cols-1 md:grid-cols-2 gap-8 text-white">

              <div className="flex items-start gap-4">
                <FiEye className="h-[40px] w-[40px]" />
                <p>
                  Mymaa aims to bring research-driven products for unmet medical needs...
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FiTarget className="h-[40px] w-[40px]" />
                <p>
                  With the mission of “Perching Future of Healthcare, Today”,
                  Mymaa focuses on producing high-quality pharma products.
                </p>
              </div>

            </div>
          </div>
        </section>

        <hr className="customContainer" />

        <section className="customContainer py-8 lg:py-20 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="grid grid-cols-1 gap-4 text-gray-500 order-2 lg:order-1">
              <div data-aos="fade-right" data-aos-delay="300">
                <h2 className="text-2xl text-color3 font-semibold mb-2 font-oswald">
                  OUR MISSION
                </h2>
                <p>To enhance the quality of life through innovative medicinal products.</p>
              </div>

              <div data-aos="fade-right" data-aos-delay="500">
                <h2 className="text-2xl text-color3 font-semibold mb-2 font-oswald">
                  OUR VISION
                </h2>
                <p>To be a global leader in the healthcare industry...</p>
              </div>

              <div data-aos="fade-right" data-aos-delay="700">
                <h2 className="text-2xl text-color3 font-semibold mb-2 font-oswald">
                  OUR VALUES
                </h2>

                <ul className="list-disc list-inside leading-relaxed">
                  <li><strong>Integrity:</strong> Highest ethical standards.</li>
                  <li><strong>Innovation:</strong> Encouraging creativity.</li>
                  <li><strong>Quality:</strong> Excellence in every product.</li>
                  <li><strong>Customer Focus:</strong> Meeting customer needs.</li>
                </ul>
              </div>
            </div>

            <div
              className="h-[360px] w-full order-1 lg:order-2"
              data-aos="fade-in"
              data-aos-delay="300"
              data-aos-duration="1400"
            >
              <img
                src="/images/about-2.png"
                className="h-full w-full object-contain"
                alt=""
              />
            </div>
          </div>
        </section>

        <hr className="customContainer" />

        <section className="customContainer py-6 lg:py-16 md:py-12">
          <div className="bg-color4 flex flex-col items-center justify-center p-4 space-y-8 md:p-10 lg:space-y-0 lg:flex-row lg:justify-between rounded-box">
            <h1 className="text-3xl text-color1 font-semibold font-oswald leading-tight text-center lg:text-left">
              Interested in learning more about our products?
            </h1>

            <a
              href="/contact"
              className="px-8 py-3 text-lg font-semibold rounded bg-color1 text-white"
            >
              Contact now!
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;
