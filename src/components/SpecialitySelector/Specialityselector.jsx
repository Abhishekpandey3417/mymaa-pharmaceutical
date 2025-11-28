import React from 'react';

// Note: This component assumes Font Awesome is correctly loaded in index.html

const specialties = [
  {
    name: "Pediatrics",
    icon: "fa-solid fa-stethoscope",
    color: "text-green-600",
    strip: "bg-green-600",
    hoverBg: "hover:bg-green-50"
  },
  {
    name: "Neurology",
    icon: "fa-solid fa-brain",
    color: "text-blue-600",
    strip: "bg-blue-600",
    hoverBg: "hover:bg-blue-50"
  },
  {
    name: "Gynaecology",
    icon: "fa-solid fa-droplet",
    color: "text-pink-600",
    strip: "bg-pink-600",
    hoverBg: "hover:bg-pink-50"
  },
  {
    name: "Cardiology",
    icon: "fa-solid fa-heart-pulse",
    color: "text-red-600",
    strip: "bg-red-600",
    hoverBg: "hover:bg-red-50"
  },
  {
    name: "Orthopedic",
    icon: "fa-solid fa-bone",
    color: "text-yellow-600",
    strip: "bg-yellow-600",
    hoverBg: "hover:bg-yellow-50"
  },
  {
    name: "Surgery",
    icon: "fa-solid fa-scissors",
    color: "text-indigo-600",
    strip: "bg-indigo-600",
    hoverBg: "hover:bg-indigo-50"
  },
  {
    name: "Dermatology",
    icon: "fa-solid fa-face-smile",
    color: "text-purple-600",
    strip: "bg-purple-600",
    hoverBg: "hover:bg-purple-50"
  },
  {
    name: "Ophthalmology",
    icon: "fa-solid fa-eye",
    color: "text-teal-600",
    strip: "bg-teal-600",
    hoverBg: "hover:bg-teal-50"
  },
];

const SpecialtyCard = ({ name, icon, color, strip, hoverBg }) => (
  <div 
    className={`relative p-6 md:p-8 flex flex-col items-center justify-center space-y-4 
                bg-white rounded-xl cursor-pointer shadow-md 
                transition duration-300 transform 
                hover:shadow-xl hover:scale-[1.03] border border-gray-100 ${hoverBg}`}
  >

    {/* Left color strip */}
    <div className={`absolute left-0 top-0 h-full w-2 rounded-l-xl ${strip}`}></div>

    {/* Icon */}
    <i className={`${icon} ${color} text-6xl md:text-7xl`}></i>
    
    {/* Label */}
    <p className="text-lg font-semibold text-gray-800 text-center">
      {name}
    </p>
  </div>
);

export default function SpecialtySelector() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-lg z-10">
        
        <div className="bg-white py-1 text-center border-b border-gray-100">
            <span className="text-sm font-medium text-gray-700">Mymaa Pharmaceutical Private Limited</span>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          
          <button className="text-3xl text-gray-700 hover:text-green-600 w-12 text-left">
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="flex items-center text-xl font-bold text-green-700">
              <span className="text-3xl">M</span>
              <span className="text-xl font-normal text-green-600 tracking-tight">ymaa</span>
              <span className="text-xs ml-1 text-gray-500">PHARMACEUTICAL</span>
          </div>
          
          <button className="text-3xl text-green-600 hover:text-green-700 w-12 text-right">
            <i className="fa-solid fa-phone"></i>
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-4 border-t border-gray-100">
            <h1 className="text-2xl font-extrabold text-gray-900 text-center">
                Choose Specialty
            </h1>
        </div>
      </header>
      
      {/* Grid */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {specialties.map((item, index) => (
            <SpecialtyCard key={index} {...item} />
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="fixed bottom-0 w-full bg-white shadow-inner p-3 border-t border-gray-200">
        <div className="flex justify-around items-center text-gray-500">
          <i className="fa-solid fa-house text-xl text-green-600"></i>
          <i className="fa-solid fa-comment-dots text-xl"></i>
          <i className="fa-solid fa-bell text-xl"></i>
          <i className="fa-solid fa-user text-xl"></i>
        </div>
      </footer>
    </div>
  );
}
