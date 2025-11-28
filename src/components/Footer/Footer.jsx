/*function Footer() {
    return (
        <>
            <footer className="mt-auto bg-color1 w-full">
                <div className="customContainer mt-auto py-10 px-4 sm:px-6 lg:px-8 lg:pt-20">
                    <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-2 gap-4">
                        <div className="col-span-full lg:col-span-1 h-[100px] w-full">
                            <a className="h-full w-full object-contain" href="/">
                                <img src="/images/footer-logo.png" className="h-full w-full object-contain" alt="" />
                            </a>
                        </div>
                        <div className="col-span-2">
                            <h4 className="font-semibold font-oswald text-lg">PRODUCTS</h4>
                            <div className="mt-3 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 text-white">
                                <div className="space-y-1 mb-1">
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/cureIq">Cure-IQ Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mycarnoPlus">Mycarno-Plus Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mycarnoPlusTablets">Mycarno-Plus Tablets</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/myOmega">My-Omega Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaaVsyp">Mymaa-V Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/myoglobin">Myoglobin Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/myzyme">Myzyme Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaaVcaps">Mymaa-V Capsules</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/kidicob-syrup">Kidicob Syrup</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/entrocure24">Entrocure-24 Capsules</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mynerveCd3">Mynerve-CD3 Tablets</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/hepaGr8">Hepa-GR8</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/myglobinF">Myoglobin-F Tablets</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/platigood">Platigood</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/wombcure">Wombcure</a></p>
                                </div>
                                <div className="space-y-1">
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaa-v-gold-f">Mymaa V Gold F</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/goodhep">GoodHep</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mynadom">Mynadom</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaa-v-gold-m">Mymaa V Gold M</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/calcob-d3">Calcob D3</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/entrocure-junior">Entrocure Junior</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaa-sure">Mymaa Sure</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/myglobin-f-drop">Myglobin F Drop</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/cuflose">Cuflose</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/mymaa-v-forte">Mymaa V Forte</a></p>
                                    <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/product/marrow-d">Marrow D</a></p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold font-oswald text-lg">LINKS</h4>
                            <div className="mt-3 grid space-y-2 text-white">
                                <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/">Home</a></p>
                                <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/team">Team</a></p>
                                <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/about">About us</a></p>
                                <p><a className="inline-flex gap-x-2 hover:text-color3 duration-200" href="/contact">Contact us</a></p>
                            </div>
                        </div>
                        <div className="col-span-full lg:col-span-1 md:col-span-1">
                            <h4 className="font-semibold font-oswald text-lg text-center lg:text-start md:text-start">CONTACT</h4>
                            <div className="mt-3 grid space-y-2">
                                <div className="flex items-center text-white col-span-full">
                                    <i className="fa-solid fa-location-arrow text-xl text-color3 me-4"></i>
                                    <p>L-76, sf-3rd Sector-12, Pratap Vihar, Ghaziabad (201009)</p>
                                </div>
                                <div className="flex items-start text-white">
                                    <i className="fa-solid fa-envelope text-xl text-color3 me-4"></i>
                                    <p>info@mymaapharmaceuticals.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2">
                        <div className="flex justify-center lg:justify-start md:justify-start text-center lg:text-start md:text-start items-center">
                            <p className="text-sm text-white">© {new Date().getFullYear()} <span className="font-oswald font-medium tracking-wide">Mymaa Pharmaceuticals Pvt. Ltd.,</span> All rights reserved.</p>
                        </div>
                        <div className="flex justify-center lg:justify-end md:justify-end">
                            <a className="size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="https://www.facebook.com/profile.php?id=61565375769924" target="_blank">
                                <i className="fa-brands fa-square-facebook"></i>
                            </a>
                            <a className="size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="#">
                                <i className="fa-brands fa-instagram"></i>
                            </a>
                            <a className="size-10 inline-flex justify-center items-center gap-x-2 text-xl font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 duration-200 focus:outline-none focus:ring-1 focus:ring-gray-600" href="#">
                                <i className="fa-brands fa-x-twitter"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer*/

import React from "react";

const DARK_BG = "#0a192f";
const ACCENT_GREEN = "#059669";

const MYMAA_ABOUT_TEXT =
  "Mymaa Pharmaceuticals Pvt. Ltd. has been bringing quality innovative pharmaceutical products to the Indian market since 2013. We are committed to health, quality, and introducing new innovations in the pharma space.";

export default function Footer() {
  return (
    <footer
      className="mt-auto w-full text-gray-300"
      style={{ backgroundColor: DARK_BG }}
    >
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-2 gap-10">
          {/* 1. Logo + About */}
          <div className="lg:col-span-1 space-y-4">
            <div className="h-[100px] w-full mb-2 -mt-27">
              <a className="h-full w-full object-contain" href="/">
                <img
                  src="/images/footer-logo.png"
                  className="h-full w-full object-contain"
                  alt="Mymaa Pharmaceuticals Logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/200x100/10b981/ffffff?text=MYMAA+LOGO";
                  }}
                />
              </a>
            </div>

            <h4 className="font-extrabold text-xl text-white mt-[-1rem]">
              ABOUT US
            </h4>
            <p className="text-sm leading-relaxed text-gray-400">
              {MYMAA_ABOUT_TEXT}
            </p>

            <div className="flex space-x-3 pt-4">
              <a
                className="size-10 flex justify-center items-center text-lg rounded-full border border-gray-600 text-white duration-300"
                href="https://www.facebook.com/profile.php?id=61565375769924"
                target="_blank"
                rel="noopener noreferrer"
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = ACCENT_GREEN)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                className="size-10 flex justify-center items-center text-lg rounded-full border border-gray-600 text-white duration-300"
                href="#"
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = ACCENT_GREEN)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <i className="fa-brands fa-x-twitter"></i>
              </a>

              <a
                className="size-10 flex justify-center items-center text-lg rounded-full border border-gray-600 text-white duration-300"
                href="#"
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = ACCENT_GREEN)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a
                className="size-10 flex justify-center items-center text-lg rounded-full border border-gray-600 text-white duration-300"
                href="#"
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = ACCENT_GREEN)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="lg:col-span-2">
            <h4 className="font-extrabold text-xl text-white">PRODUCTS</h4>
            <div className="mt-4 grid grid-cols-2 text-sm gap-y-2 gap-x-6">
              <div className="space-y-2">
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/cureIq"
                  >
                    Cure-IQ Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mycarnoPlus"
                  >
                    Mycarno-Plus Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mycarnoPlusTablets"
                  >
                    Mycarno-Plus Tablets
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/myOmega"
                  >
                    My-Omega Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mymaaVsyp"
                  >
                    Mymaa-V Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/myoglobin"
                  >
                    Myoglobin Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/myzyme"
                  >
                    Myzyme Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mymaaVcaps"
                  >
                    Mymaa-V Capsules
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/kidicob-syrup"
                  >
                    Kidicob Syrup
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/entrocure24"
                  >
                    Entrocure-24 Capsules
                  </a>
                </p>
              </div>

              <div className="space-y-2">
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mynerveCd3"
                  >
                    Mynerve-CD3 Tablets
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/hepaGr8"
                  >
                    Hepa-GR8
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/myglobinF"
                  >
                    Myoglobin-F Tablets
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/platigood"
                  >
                    Platigood
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/wombcure"
                  >
                    Wombcure
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mymaa-v-gold-f"
                  >
                    Mymaa V Gold F
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/goodhep"
                  >
                    GoodHep
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mynadom"
                  >
                    Mynadom
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/mymaa-v-gold-m"
                  >
                    Mymaa V Gold M
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-color3 duration-200"
                    href="/product/calcob-d3"
                  >
                    Calcob D3
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* LINKS */}
          <div className="lg:col-span-1">
            <h4 className="font-extrabold text-xl text-white">LINKS</h4>
            <div className="mt-4 grid space-y-2 text-sm">
              <p>
                <a className="hover:text-color3 duration-200" href="/">
                  Home
                </a>
              </p>
              <p>
                <a className="hover:text-color3 duration-200" href="/team">
                  Team
                </a>
              </p>
              <p>
                <a className="hover:text-color3 duration-200" href="/about">
                  About us
                </a>
              </p>
              <p>
                <a className="hover:text-color3 duration-200" href="/contact">
                  Contact us
                </a>
              </p>
            </div>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-1">
            <h4 className="font-extrabold text-xl text-white">CONTACT</h4>
            <div className="mt-4 grid space-y-4 text-sm">
              <div className="flex items-start text-white">
                <i
                  className="fa-solid fa-location-dot text-xl mt-1 me-4"
                  style={{ color: ACCENT_GREEN }}
                ></i>
                <p>
                  26/11, Lower Basement, Radiant Apartment, Wazir Hasan Road,
                  Lucknow-226001 (UP)
                </p>
              </div>

              <div className="flex items-start text-white">
                <i
                  className="fa-solid fa-envelope text-xl mt-1 me-4"
                  style={{ color: ACCENT_GREEN }}
                ></i>
                <p>
                  <a
                    href="mailto:info@mymaapharmaceuticals.com"
                    className="hover:text-color3"
                  >
                    info@mymaapharmaceuticals.com
                  </a>
                </p>
              </div>

              <div className="flex items-start text-white">
                <i
                  className="fa-solid fa-phone text-xl mt-1 me-4"
                  style={{ color: ACCENT_GREEN }}
                ></i>
                <p>
                  <a href="tel:+919876543210" className="hover:text-color3">
                    +91 (987) 654-3210
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-start">
            <p className="text-sm text-gray-400 mt-4 md:mt-0">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-white">
                Mymaa Pharmaceuticals Pvt. Ltd.,
              </span>{" "}
              All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
