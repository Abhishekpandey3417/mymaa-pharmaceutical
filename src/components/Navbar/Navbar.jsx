import { Link, NavLink } from "react-router-dom";
// Note: External CSS import removed, replaced with inline Tailwind styling.

// Custom colors used:
// -- Primary Blue: text-blue-800 (for main links and focus)
// -- Accent Teal: bg-teal-600 (for the Contact CTA button and banner)
// -- Hover Pink: text-pink-600 (for subtle icon contrast)

// Component implementation:
export default function Navbar() {
  // Function to close the mobile sidebar (drawer)
  function handleSideBar() {
    const drawer = document.getElementById("my-drawer-4");
    if (drawer) drawer.checked = false;
  }

  // Define the main navigation links for desktop
  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Team", to: "/team" },
    { name: "About us", to: "/about" },
  ];

  // Define the massive list of products separately to keep JSX clean
  const products = [
    { name: "Cure-IQ Syrup", to: "/product/cureIq" },
    { name: "Mycarno-Plus Syrup", to: "/product/mycarnoPlus" },
    { name: "Mycarno-Plus Tablet", to: "/product/mycarnoPlusTablets" },
    { name: "My-Omega Syrup", to: "/product/myOmega" },
    { name: "Mymaa-V Syrup", to: "/product/mymaaVsyp" },
    { name: "Myoglobin Syrup", to: "/product/myoglobin" },
    { name: "Myzyme Syrup", to: "/product/myzyme" },
    { name: "Mymaa-V Capsules", to: "/product/mymaaVcaps" },
    { name: "Entrocure-24 Capsules", to: "/product/entrocure24" },
    { name: "Mynerve-CD3 Tablets", to: "/product/mynerveCd3" },
    { name: "Hepa-GR8 Syrup", to: "/product/hepa-gr8" },
    { name: "Myoglobin-F Tablets", to: "/product/myoglobinF" },
    { name:"GynaecologistProduct",to:"/product/gynaecologist"},
    {name:"PediatricProduct",to:"/product/pediatric"},
    {name:"NeurologyProduct", to:"/product/neurology"},
    { name: "Platigood", to: "/product/platigood" },
    { name: "Wombcure", to: "/product/wombcure" },
    { name: "Kidicob Syrup", to: "/product/kidicob-syrup" },
    { name: "Mymaa V Gold F", to: "/product/mymaa-v-gold-f" },
    { name: "GoodHep", to: "/product/goodhep" },
    { name: "Mynadom", to: "/product/mynadom" },
    { name: "Mymaa V Gold M", to: "/product/mymaa-v-gold-m" },
    { name: "Calcob D3", to: "/product/calcob-d3" },
    { name: "Entrocure Junior", to: "/product/entrocure-junior" },
    { name: "Mymaa Sure", to: "/product/mymaa-sure" },
    { name: "Myglobin F Drop", to: "/product/myglobin-f-drop" },
    { name: "Cuflose", to: "/product/cuflose" },
    { name: "Mymaa V Forte", to: "/product/mymaa-v-forte" },
    { name: "Marrow D", to: "/product/marrow-d" },
  ];

  return (
    <>
      {/* Custom CSS for the marquee effect - Duration increased to 45s */}
      <style>
        {`
          @keyframes scroll-left {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .marquee-text {
            animation: scroll-left 45s linear infinite; /* Increased duration for smoothness */
            white-space: nowrap;
            display: inline-block;
            padding-left: 100%; /* Start off-screen */
          }
        `}
      </style>
      
      {/* Header is fixed to the top for constant access */}
      <header className="sticky top-0 w-full z-50 shadow-lg bg-white">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-4">
          
          {/* TOP ROW: LOGO + ICONS/MOBILE TOGGLE */}
          <div className="flex items-center justify-between border-b border-gray-100 lg:border-none pb-4 lg:pb-0">
            
            {/* Logo */}
            <Link to="/" className="h-16 sm:h-20 lg:h-24 flex items-center p-0">
              <img
                src="/images/logo-full-2.png" 
                className="w-full h-full object-contain"
                alt="Mymaa Pharmaceuticals Logo"
              />
            </Link>

            {/* Desktop Navigation & Icons (lg and up) */}
            <div className="hidden lg:flex flex-col items-end">

              {/* Top-right icons */}
              <div className="flex items-center gap-4 text-gray-700 text-2xl mb-3">
                <Link to="/cart" className="hover:text-pink-600 transition duration-200" title="Shopping Cart">
                  <i className="fa-solid fa-cart-shopping"></i>
                </Link>
                <Link to="/notifications" className="hover:text-pink-600 transition duration-200" title="Notifications">
                  <i className="fa-solid fa-bell"></i>
                </Link>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 transition duration-200" title="Facebook">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
              </div>
              
              {/* DESKTOP NAV LINKS BELOW ICONS */}
              <ul className="flex items-center gap-6 text-lg font-medium whitespace-nowrap">

                {/* Standard Links */}
                {navLinks.map((item) => (
                  <li key={item.name}>
                    <NavLink 
                      to={item.to} 
                      className={({ isActive }) => 
                        `text-gray-700 hover:text-blue-800 transition duration-200 pb-1 ${isActive ? 'text-blue-800 border-b-2 border-blue-800' : ''}`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}

                {/* Products Dropdown Menu */}
                <li className="group relative">
                  <div tabIndex={0} role="button" className="m-1 flex items-center text-gray-700 hover:text-blue-800 transition duration-200 cursor-pointer pb-1">
                    Products 
                    <i className="fa-solid fa-caret-down ms-2 text-sm"></i>
                  </div>

                  {/* Dropdown Content */}
                  <div
                    className="hidden group-hover:block absolute right-0 top-full mt-0 transition-all duration-300 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 
                               z-50 p-4 bg-white shadow-2xl rounded-xl border border-gray-200 transform scale-95 group-hover:scale-100"
                    style={{ minWidth: '400px', maxWidth: '480px' }}
                  >
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-base font-normal">
                        {products.map((product) => (
                          <li key={product.to} className="hover:bg-gray-100 rounded-md transition duration-150">
                            <Link 
                              to={product.to} 
                              className="block p-2 text-gray-700 hover:text-teal-600 truncate"
                            >
                              {product.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                  </div>
                </li>

                {/* Contact CTA Button */}
                <li>
                  <NavLink
                    to="/contact"
                    className="inline-block bg-teal-600 text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-teal-700 transition duration-300 transform hover:scale-105"
                  >
                    Contact us
                  </NavLink>
                </li>

              </ul>
            </div>
            
            {/* Mobile Drawer Button & Icons (lg hidden) */}
            <div className="flex items-center gap-4 lg:hidden">
              {/* Mobile Icons */}
              <div className="flex gap-4 text-gray-700 text-xl">
                <Link to="/cart" className="hover:text-pink-600" title="Shopping Cart">
                  <i className="fa-solid fa-cart-shopping"></i>
                </Link>
                <Link to="/notifications" className="hover:text-pink-600" title="Notifications">
                  <i className="fa-solid fa-bell"></i>
                </Link>
              </div>
              
              {/* Drawer Toggle */}
              <div className="drawer drawer-end">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content">
                  <label
                    htmlFor="my-drawer-4"
                    className="text-2xl bg-blue-800 text-white p-2 rounded-lg cursor-pointer transition hover:bg-blue-900"
                  >
                    <i className="fa-solid fa-bars"></i>
                  </label>
                </div>

                {/* Drawer menu */}
                <div className="drawer-side">
                  <label htmlFor="my-drawer-4" className="drawer-overlay"></label>

                  <ul className="menu p-6 w-72 min-h-full bg-gray-50 text-gray-800 border-l border-gray-200">
                    
                    {/* Standard Links */}
                    {navLinks.map((item) => (
                      <li key={item.name} className="py-1">
                        <NavLink 
                          to={item.to} 
                          onClick={handleSideBar}
                          className={({ isActive }) => 
                            `font-semibold rounded-lg ${isActive ? 'bg-teal-600 text-white' : 'hover:bg-blue-100'}`
                          }
                        >
                          {item.name}
                        </NavLink>
                      </li>
                    ))}

                    {/* Products Dropdown (Mobile) */}
                    <li className="py-1">
                      <details>
                        <summary className="font-semibold text-gray-800 hover:bg-blue-100 rounded-lg">
                          Products
                        </summary>
                        <ul className="p-2 space-y-1">
                          {products.map((product) => (
                            <li key={product.to}>
                              <NavLink 
                                to={product.to} 
                                onClick={handleSideBar}
                                className={({ isActive }) => 
                                  `text-sm font-medium rounded-md ${isActive ? 'bg-teal-500 text-white' : 'hover:bg-teal-50'}`
                                }
                              >
                                {product.name}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                    
                    {/* Contact us (Mobile) */}
                    <li className="mt-4">
                      <NavLink
                        to="/contact"
                        onClick={handleSideBar}
                        className="text-center bg-blue-800 text-white rounded-lg font-bold shadow-md hover:bg-blue-900"
                      >
                        Contact us
                      </NavLink>
                    </li>

                    {/* Mobile Social Link */}
                    <li className="mt-6 border-t pt-4">
                      <a 
                        href="https://facebook.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-center flex items-center justify-center gap-2 text-blue-800 hover:bg-blue-100 rounded-lg"
                      >
                        <i className="fa-brands fa-facebook-square text-xl"></i>
                        <span className="font-semibold">Find us on Facebook</span>
                      </a>
                    </li>

                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING ANNOUNCEMENT BANNER */}
        <div className="w-full overflow-hidden bg-teal-600 py-2 border-t border-teal-700">
          <p className="text-white text-center text-sm sm:text-base font-semibold uppercase tracking-wider marquee-text">
            🌟 MYMAA PHARMACEUTICAL: Committed to Quality Medicine. Your Health is Our Priority. Excellent Selection Available Now. 💊 
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            MYMAA PHARMACEUTICAL: Committed to Quality Medicine. Your Health is Our Priority. Excellent Selection Available Now. 🌟
          </p>
        </div>
      </header>
    </>
  );
}