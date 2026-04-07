const categories = [
  { name: "Fruits & Vegetables", emoji: "🥦", bg: "bg-green-50", border: "border-green-200" },
  { name: "Dairy & Breakfast", emoji: "🥛", bg: "bg-yellow-50", border: "border-yellow-200" },
  { name: "Munchies", emoji: "🍿", bg: "bg-red-50", border: "border-red-200" },
  { name: "Cold Drinks & Juices", emoji: "🧃", bg: "bg-blue-50", border: "border-blue-200" },
  { name: "Instant & Frozen Food", emoji: "🍜", bg: "bg-orange-50", border: "border-orange-200" },
  { name: "Tea & Coffee", emoji: "☕", bg: "bg-amber-50", border: "border-amber-200" },
  { name: "Bakery & Biscuits", emoji: "🍞", bg: "bg-pink-50", border: "border-pink-200" },
  { name: "Sweet Tooth", emoji: "🍫", bg: "bg-purple-50", border: "border-purple-200" },
  { name: "Atta, Rice & Dal", emoji: "🌾", bg: "bg-lime-50", border: "border-lime-200" },
  { name: "Dry Fruits & Cereals", emoji: "🥜", bg: "bg-teal-50", border: "border-teal-200" },
  { name: "Sauces & Spreads", emoji: "🫙", bg: "bg-cyan-50", border: "border-cyan-200" },
  { name: "Personal Care", emoji: "🧴", bg: "bg-indigo-50", border: "border-indigo-200" },
];

const CategoryCards = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 mt-8">
      <h2 className="text-xl font-bold text-dark mb-4">Shop by Category</h2>
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border ${cat.bg} ${cat.border} cursor-pointer hover:shadow-md hover:scale-105 transition-all duration-200`}
          >
            <span className="text-3xl">{cat.emoji}</span>
            <p className="text-xs font-medium text-gray-700 text-center mt-2 leading-tight">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryCards;