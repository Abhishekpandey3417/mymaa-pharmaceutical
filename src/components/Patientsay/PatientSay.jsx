import React, { useState, useEffect } from "react";

// Updated Testimonials With Avatars, Names, and Roles
const testimonials = [
  {
    name: "Amit Sharma",
    role: "Patient",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "Value Formulations has provided trusted pharmaceutical support since 2013. Their dedication to quality is always visible.",
  },
  {
    name: "Dr. Meera Khanna",
    role: "Consulting Doctor",
    avatar: "https://i.pravatar.cc/150?img=32",
    rating: 5,
    text: "I recommend their products for consistent results. Patients show improvement faster and respond better to the treatment.",
  },
  {
    name: "Rahul Verma",
    role: "Distributor",
    avatar: "https://i.pravatar.cc/150?img=40",
    rating: 4,
    text: "Their supply chain is reliable. Deliveries are always on time with perfect packaging and zero issues.",
  },
  {
    name: "Suman Gupta",
    role: "Customer",
    avatar: "https://i.pravatar.cc/150?img=20",
    rating: 5,
    text: "Their patient-first approach makes them stand out. The medicines genuinely help improve lives.",
  },
];

export default function PatientTestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const numTestimonials = testimonials.length;

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % numTestimonials);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-sans">
      {/* HEADER */}
      <header className="sticky top-0 bg-white shadow-md z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <button className="text-2xl text-gray-700 hover:text-green-600">
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="flex flex-col items-center">
            <div className="flex items-center text-2xl font-bold text-green-700">
              <span className="">V</span>
              <span className="text-xl font-normal text-green-600 tracking-tight">
                ALUE
              </span>
            </div>
            <span className="text-xs font-medium text-gray-500 -mt-1">
              FORMULATIONS
            </span>
          </div>

          <button className="text-2xl text-green-600">
            <i className="fa-solid fa-phone"></i>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          What Our Patients Say
        </h1>

        {/* Testimonial Card */}
        <div
          key={currentIndex}
          className="
            bg-white shadow-xl rounded-2xl p-10 md:p-12 
            transition-all duration-700 ease-in-out 
            transform animate-fadeSlide
          "
        >
          {/* Avatar + Name */}
          <div className="flex items-center space-x-5 mb-6">
            <img
              src={current.avatar}
              alt={current.name}
              className="h-16 w-16 rounded-full shadow-md object-cover"
            />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {current.name}
              </h3>
              <p className="text-sm text-gray-500">{current.role}</p>
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex items-center mb-5">
            {[...Array(current.rating)].map((_, i) => (
              <i
                key={i}
                className="fa-solid fa-star text-yellow-400 text-lg mr-1"
              ></i>
            ))}
          </div>

          {/* Review Text */}
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            {current.text}
          </p>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-green-600" : "w-3 bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="fixed bottom-0 w-full bg-blue-900 shadow-inner p-3">
        <div className="max-w-4xl mx-auto flex justify-around items-center text-white">
          <div className="flex flex-col items-center text-green-400">
            <i className="fa-solid fa-house text-xl"></i>
            <span className="text-xs mt-1">Home</span>
          </div>
          <div className="flex flex-col items-center text-gray-300 hover:text-white">
            <i className="fa-solid fa-gamepad text-xl"></i>
            <span className="text-xs mt-1">Games</span>
          </div>
          <div className="flex flex-col items-center text-gray-300 hover:text-white">
            <i className="fa-solid fa-folder-open text-xl"></i>
            <span className="text-xs mt-1">Files</span>
          </div>
          <div className="flex flex-col items-center relative text-gray-300 hover:text-white">
            <i className="fa-solid fa-layer-group text-xl"></i>
            <span className="text-xs mt-1">Tabs</span>
            <span className="absolute top-0 right-0 -mt-1 -mr-2 text-xs bg-red-500 rounded-full h-4 w-4 flex items-center justify-center font-bold">
              4
            </span>
          </div>
          <div className="flex flex-col items-center text-gray-300 hover:text-white">
            <i className="fa-solid fa-bars text-xl"></i>
            <span className="text-xs mt-1">Menu</span>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeSlide {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeSlide {
          animation: fadeSlide 0.7s ease-out;
        }
      `}</style>
    </div>
  );
}
