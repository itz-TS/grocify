import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    id: 1,
    bg: "bg-gradient-to-r from-green-400 to-green-600",
    title: "Fresh Fruits & Vegetables",
    subtitle: "Straight from the farm to your door",
    offer: "Up to 40% OFF",
    emoji: "🥦🍎🥕",
    btn: "Shop Now",
  },
  {
    id: 2,
    bg: "bg-gradient-to-r from-orange-400 to-orange-600",
    title: "Dairy & Breakfast Essentials",
    subtitle: "Start your day the healthy way",
    offer: "Min 20% OFF",
    emoji: "🥛🧀🥚",
    btn: "Order Now",
  },
  {
    id: 3,
    bg: "bg-gradient-to-r from-purple-400 to-purple-600",
    title: "Snacks & Munchies",
    subtitle: "Because every craving deserves the best",
    offer: "Buy 2 Get 1 FREE",
    emoji: "🍿🍪🧆",
    btn: "Grab Now",
  },
  {
    id: 4,
    bg: "bg-gradient-to-r from-blue-400 to-blue-600",
    title: "Cold Drinks & Juices",
    subtitle: "Stay refreshed all day long",
    offer: "Flat 30% OFF",
    emoji: "🧃🥤🍹",
    btn: "Shop Now",
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((current - 1 + banners.length) % banners.length);
  const next = () => setCurrent((current + 1) % banners.length);

  return (
    <div className="relative w-full h-56 md:h-72 overflow-hidden rounded-xl mx-auto max-w-[1400px] mt-4 px-6">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-700 rounded-xl ${banner.bg} ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="flex items-center justify-between h-full px-10">
            {/* Text */}
            <div className="text-white">
              <span className="bg-white text-orange-500 font-bold text-sm px-3 py-1 rounded-full mb-3 inline-block">
                {banner.offer}
              </span>
              <h2 className="text-3xl font-extrabold mt-2">{banner.title}</h2>
              <p className="text-white/80 mt-1 text-base">{banner.subtitle}</p>
              <button className="mt-4 bg-white text-gray-800 font-semibold px-6 py-2 rounded-full hover:bg-gray-100 transition-all">
                {banner.btn}
              </button>
            </div>

            {/* Emoji */}
            <div className="text-7xl hidden md:block">{banner.emoji}</div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-1.5 shadow"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-1.5 shadow"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === current ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;