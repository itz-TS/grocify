import { useCart } from "../../context/CartContext";
import { ShoppingCart, Plus, Minus } from "lucide-react";

const allProducts = {
  bestSellers: [
    { id: 1, name: "Fresh Bananas", weight: "1 dozen", price: 49, originalPrice: 65, discount: 25, emoji: "🍌" },
    { id: 2, name: "Whole Milk", weight: "500 ml", price: 28, originalPrice: 32, discount: 12, emoji: "🥛" },
    { id: 3, name: "Brown Eggs", weight: "6 pcs", price: 72, originalPrice: 90, discount: 20, emoji: "🥚" },
    { id: 4, name: "Tomatoes", weight: "500 g", price: 25, originalPrice: 35, discount: 28, emoji: "🍅" },
    { id: 5, name: "Basmati Rice", weight: "1 kg", price: 120, originalPrice: 150, discount: 20, emoji: "🌾" },
    { id: 6, name: "Amul Butter", weight: "100 g", price: 55, originalPrice: 60, discount: 8, emoji: "🧈" },
    { id: 7, name: "Lays Classic", weight: "73 g", price: 20, originalPrice: 20, discount: 0, emoji: "🍟" },
    { id: 8, name: "Orange Juice", weight: "1 L", price: 99, originalPrice: 130, discount: 24, emoji: "🍊" },
  ],
  fruits: [
    { id: 9, name: "Red Apples", weight: "4 pcs", price: 89, originalPrice: 110, discount: 19, emoji: "🍎" },
    { id: 10, name: "Mango", weight: "1 kg", price: 149, originalPrice: 180, discount: 17, emoji: "🥭" },
    { id: 11, name: "Watermelon", weight: "1 pc", price: 59, originalPrice: 80, discount: 26, emoji: "🍉" },
    { id: 12, name: "Grapes", weight: "500 g", price: 69, originalPrice: 90, discount: 23, emoji: "🍇" },
    { id: 13, name: "Spinach", weight: "250 g", price: 19, originalPrice: 25, discount: 24, emoji: "🥬" },
    { id: 14, name: "Carrots", weight: "500 g", price: 29, originalPrice: 40, discount: 27, emoji: "🥕" },
    { id: 15, name: "Potatoes", weight: "1 kg", price: 35, originalPrice: 45, discount: 22, emoji: "🥔" },
    { id: 16, name: "Onions", weight: "1 kg", price: 40, originalPrice: 55, discount: 27, emoji: "🧅" },
  ],
  dairy: [
    { id: 17, name: "Curd", weight: "400 g", price: 42, originalPrice: 50, discount: 16, emoji: "🍶" },
    { id: 18, name: "Paneer", weight: "200 g", price: 89, originalPrice: 110, discount: 19, emoji: "🧀" },
    { id: 19, name: "Ghee", weight: "500 ml", price: 299, originalPrice: 350, discount: 14, emoji: "🫙" },
    { id: 20, name: "Cheese Slices", weight: "200 g", price: 99, originalPrice: 120, discount: 17, emoji: "🧀" },
    { id: 21, name: "Lassi", weight: "200 ml", price: 25, originalPrice: 30, discount: 17, emoji: "🥛" },
    { id: 22, name: "Butter Milk", weight: "500 ml", price: 20, originalPrice: 25, discount: 20, emoji: "🍼" },
    { id: 23, name: "Amul Taaza", weight: "1 L", price: 68, originalPrice: 75, discount: 9, emoji: "🥛" },
    { id: 24, name: "Flavoured Yogurt", weight: "100 g", price: 35, originalPrice: 40, discount: 12, emoji: "🍮" },
  ],
};

const ProductCard = ({ product }) => {
  const { cartItems, addToCart, removeFromCart } = useCart();
  const cartItem = cartItems.find((item) => item.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="flex-shrink-0 w-44 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden">
      {product.discount > 0 && (
        <div className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 w-fit rounded-br-lg">
          {product.discount}% OFF
        </div>
      )}
      <div className="flex items-center justify-center h-28 bg-gray-50 text-6xl">
        {product.emoji}
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-400">{product.weight}</p>
        <h3 className="text-sm font-semibold text-dark mt-0.5 leading-tight">{product.name}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-bold text-dark">₹{product.price}</span>
          {product.discount > 0 && (
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>
        <div className="mt-2">
          {qty === 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="w-full flex items-center justify-center gap-1 border-2 border-primary text-primary font-semibold text-sm py-1.5 rounded-lg hover:bg-primary hover:text-white transition-all"
            >
              <ShoppingCart size={14} />
              Add
            </button>
          ) : (
            <div className="flex items-center justify-between border-2 border-primary rounded-lg overflow-hidden">
              <button
                onClick={() => removeFromCart(product.id)}
                className="bg-primary text-white px-2 py-1.5 hover:bg-green-600"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-primary">{qty}</span>
              <button
                onClick={() => addToCart(product)}
                className="bg-primary text-white px-2 py-1.5 hover:bg-green-600"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductRow = ({ title, category }) => {
  const products = allProducts[category] || allProducts.bestSellers;

  return (
    <div className="max-w-[1400px] mx-auto px-6 mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-dark">{title}</h2>
        <button className="text-sm text-primary font-semibold hover:underline">See All</button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductRow;