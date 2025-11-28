import React, { useEffect, useState, useRef } from "react";

// Counter Hook with Visibility Trigger
const useAnimatedCounter = (endValue, duration = 3500, startAnimation) => {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!startAnimation) return;
    if (typeof endValue !== "number" || endValue <= 0) return;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = Math.floor(progress * endValue);

      setCount(currentValue);

      if (progress < 1) requestAnimationFrame(animate);
      else setCount(endValue);
    };

    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [endValue, duration, startAnimation]);

  return count.toLocaleString();
};

// Stats Data
const statistics = [
  { icon: "fa-solid fa-users", title: "Total Visitors", value: 5200, unit: "+", color: "from-blue-500 to-indigo-600" },
  { icon: "fa-solid fa-hand-holding-medical", title: "Satisfied Patients", value: 1850, unit: "+", color: "from-teal-500 to-emerald-600" },
  { icon: "fa-solid fa-user-tie", title: "Doctors/Clients Trust", value: 3500, unit: "+", color: "from-purple-500 to-fuchsia-600" },
  { icon: "fa-solid fa-hospital", title: "Treatment Varieties", value: 1000, unit: "+", color: "from-red-500 to-rose-600" },
];

// Frosted Glass Card with Left Border
const StatCard = ({ icon, title, value, unit, color }) => {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const animatedValue = useAnimatedCounter(value, 3500, visible);

  const gradientColors = color
    .replace("from-", "")
    .replace(" to-", ", ")
    .split(",");

  return (
    <div
      ref={ref}
      className="
        relative p-8 rounded-3xl h-full
        bg-white/25 backdrop-blur-2xl 
        border border-white/30 shadow-xl
        transition-all duration-500 
        hover:-translate-y-1 hover:shadow-2xl
      "
      style={{
        borderLeft: `10px solid`,
        borderImage: `linear-gradient(to bottom right, ${gradientColors[0]}, ${gradientColors[1]}) 1`,
      }}
    >
      <div
        className={`absolute inset-0 rounded-3xl opacity-0 hover:opacity-10 
        bg-gradient-to-br ${color} blur-xl transition-all duration-700`}
      />

      <div className="relative flex h-full flex-col items-start">
        <div
          className={`h-16 w-16 rounded-2xl mb-5 flex items-center justify-center 
          bg-gradient-to-br ${color} shadow-md`}
        >
          <i className={`${icon} text-white text-3xl`}></i>
        </div>

        <div
          className={`text-4xl lg:text-5xl font-extrabold 
          bg-gradient-to-br ${color} bg-clip-text text-transparent`}
        >
          {animatedValue}
          <span className="text-2xl ml-1 font-bold">{unit}</span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900/90 mt-3">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default function KeyStatistics() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Our Global Footprint
          </h2>

          <p className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">
            Mymaa by the Numbers
          </p>
        </div>

        {/* Uniform Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {statistics.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </div>

      </div>
    </section>
  );
}
