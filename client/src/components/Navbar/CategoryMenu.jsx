import { ChevronDown } from "lucide-react";

const categories = [
  { name: "Fruits & Vegetables", icon: "🥦" },
  { name: "Dairy & Breakfast", icon: "🥛" },
  { name: "Munchies", icon: "🍿" },
  { name: "Cold Drinks & Juices", icon: "🧃" },
  { name: "Instant & Frozen Food", icon: "🍜" },
  { name: "Tea, Coffee & Health Drinks", icon: "☕" },
  { name: "Bakery & Biscuits", icon: "🍞" },
  { name: "Sweet Tooth", icon: "🍫" },
  { name: "Atta, Rice & Dal", icon: "🌾" },
  { name: "Dry Fruits & Cereals", icon: "🥜" },
  { name: "Sauces & Spreads", icon: "🫙" },
  { name: "Personal Care", icon: "🧴" },
];

const CategoryMenu = () => {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6">
        <ul className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {categories.map((cat, index) => (
            <li key={index} className="flex-shrink-0">
              <button className="flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-gray-700 hover:text-primary whitespace-nowrap transition-all group">
                <span>{cat.icon}</span>
                <span className="group-hover:text-primary">{cat.name}</span>
                <ChevronDown size={14} className="text-gray-400 group-hover:text-primary" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CategoryMenu;