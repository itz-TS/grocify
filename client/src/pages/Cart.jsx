import { Link } from "react-router-dom";
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-light">
        <div className="max-w-[1400px] mx-auto px-6 py-10">
          <h2 className="text-2xl font-bold text-dark mb-6">My Cart</h2>
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl shadow p-16 gap-4">
            <ShoppingCart size={64} className="text-gray-300" />
            <h3 className="text-xl font-bold text-gray-500">Your cart is empty!</h3>
            <p className="text-gray-400 text-sm">Add items to your cart to see them here</p>
            <Link
              to="/"
              className="mt-2 bg-primary text-white font-semibold px-8 py-2.5 rounded-lg hover:bg-green-600 transition-all"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light">
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-dark mb-6">My Cart</h2>

        <div className="flex gap-6 items-start">

          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
              >
                {/* Emoji */}
                <div className="text-5xl w-16 h-16 flex items-center justify-center bg-gray-50 rounded-lg">
                  {item.emoji}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-dark">{item.name}</h3>
                  <p className="text-sm text-gray-400">{item.weight}</p>
                  <p className="text-sm font-bold text-dark mt-1">₹{item.price}</p>
                </div>

                {/* Qty Controls */}
                <div className="flex items-center border-2 border-primary rounded-lg overflow-hidden">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-primary text-white px-3 py-1.5 hover:bg-green-600"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-bold text-primary px-4">{item.qty}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-primary text-white px-3 py-1.5 hover:bg-green-600"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Item Total */}
                <p className="text-sm font-bold text-dark w-16 text-right">
                  ₹{item.price * item.qty}
                </p>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-80 bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
            <h3 className="text-lg font-bold text-dark mb-4">Order Summary</h3>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-green-500 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Discount</span>
                <span className="text-green-500 font-semibold">-₹0</span>
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between font-bold text-dark text-base">
                <span>Total</span>
                <span>₹{getCartTotal()}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 w-full block text-center bg-primary text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-all"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/"
              className="mt-3 w-full block text-center text-primary font-semibold py-2 rounded-lg border-2 border-primary hover:bg-green-50 transition-all"
            >
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;