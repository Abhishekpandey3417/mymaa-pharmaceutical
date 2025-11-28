import React from 'react';
// Assuming Tailwind CSS is configured for the project

const reasons = [
  {
    icon: "fa-solid fa-flask-vial",
    title: "Uncompromising Quality",
    description: "We adhere to stringent global manufacturing standards, ensuring every product meets the highest benchmarks of safety and efficacy.",
    color: "bg-blue-100 text-blue-800"
  },
  {
    icon: "fa-solid fa-star-of-life",
    title: "Patient-Centric Approach",
    description: "Our mission is rooted in improving health outcomes. We develop medicines that are accessible, effective, and targeted to patient needs.",
    color: "bg-teal-100 text-teal-700"
  },
  {
    icon: "fa-solid fa-microscope",
    title: "Innovation & Research",
    description: "Driven by continuous research and development, we bring innovative formulations and advanced therapeutic solutions to the market.",
    color: "bg-pink-100 text-pink-600"
  },
  {
    icon: "fa-solid fa-handshake-simple",
    title: "Trusted Partnership",
    description: "We build strong, ethical relationships with healthcare professionals, fostering a community dedicated to better patient care.",
    color: "bg-indigo-100 text-indigo-700"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Subtitle */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Our Commitment
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Why Choose Mymaa Pharmaceutical?
          </p>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Experience the difference that dedication to quality, innovation, and ethical practice makes in healthcare.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              // Card Styling
              className="group flex flex-col items-center text-center p-8 bg-white rounded-xl shadow-xl transition duration-500 
                         hover:shadow-2xl hover:scale-[1.03] border-t-4 border-transparent hover:border-teal-600"
            >
              
              {/* Icon Container with multi-color design */}
              <div 
                className={`flex items-center justify-center h-16 w-16 rounded-full mb-6 shadow-lg transition duration-300 
                            ${reason.color} group-hover:shadow-2xl`}
              >
                <i className={`${reason.icon} text-2xl`}></i>
              </div>

              {/* Card Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition duration-300">
                {reason.title}
              </h3>
              <p className="text-base text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}