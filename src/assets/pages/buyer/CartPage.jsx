import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cartAPI } from "../../../services/apiHelpers";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  Loader2,
  Package,
  Truck,
  Shield,
  Gift,
  ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (isAuthenticated) fetchCart();
    else setLoading(false);
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      console.log(response);
      if (response.status && response.cart) setCart(response.cart);
      else setCart({ items: [], totalPrice: 0 });
      console.log(cart);
    } catch (err) {
      toast.error("Failed to fetch cart");
      setCart({ items: [], totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, change) => {
    if (!isAuthenticated) return navigate("/login");

    try {
      setUpdating(true);
      const item = cart.items.find((i) => i.product._id === productId);
      if (!item) return;

      const newQty = Math.max(1, item.quantity + change);
      if (newQty > item.product.quantity) {
        alert(`Only ${item.product.quantity} items in stock`);
        return;
      }

      await cartAPI.updateCartItem(productId, newQty);
      await fetchCart();
    } catch (err) {
      toast.error("Failed to update quantity");
    } finally {
      setUpdating(false);
    }
  };

  const removeItem = async (productId) => {
    if (!isAuthenticated) return navigate("/login");

    try {
      setUpdating(true);
      await cartAPI.removeFromCart(productId);
      await fetchCart();
    } catch (err) {
      toast.error("Failed to remove item");
    } finally {
      setUpdating(false);
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) return navigate("/login");
    if (!confirm("Clear your cart?")) return;

    try {
      setUpdating(true);
      await cartAPI.clearCart();
      setCart({ items: [], totalPrice: 0 });
    } catch (err) {
      toast.error("Failed to clear cart");
    } finally {
      setUpdating(false);
    }
  };

  const continueShopping = () => navigate("/");

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );

  const cartItems = cart?.items || [];
  const subtotal = cart?.totalPrice || 0;
  const shipping = subtotal > 100 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const getPhotoUrl = (photoId) => {
    if (!photoId) return null;
    // Replace with your API for signed URLs
    return `https://yourcdn.com/${photoId}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <p className="text-gray-600 mt-1">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in
              your cart
            </p>
          </div>
          {cartItems.length > 0 && (
            <div className="flex gap-4">
              <button
                onClick={clearCart}
                disabled={updating}
                className="text-red-600 hover:text-red-800"
              >
                {updating ? "Processing..." : "Clear Cart"}
              </button>
              <button
                onClick={continueShopping}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
              >
                <ArrowLeft size={20} /> Continue Shopping
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <div className="bg-white p-12 rounded-xl text-center shadow-sm">
                <ShoppingCart
                  className="mx-auto text-gray-300 mb-4"
                  size={64}
                />
                <h2 className="text-2xl font-semibold mb-2">
                  Your cart is empty
                </h2>
                <p className="text-gray-600 mb-6">
                  Add some items to get started!
                </p>
                <button
                  onClick={continueShopping}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm">
                <div className="p-6 border-b grid grid-cols-12 gap-4 text-sm font-medium text-gray-500">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-center">Total</div>
                </div>

                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="p-6 hover:bg-gray-50 transition"
                    >
                      <div className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-6 flex items-center gap-4">
                          <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                            {item.product.photo?.[0] ? (
                              <img
                                src={getPhotoUrl(item.product.photo[0])}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Package className="w-full h-full text-gray-400" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800">
                              {item.product.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <div className="col-span-2 text-center font-medium">
                          ${Number(item.price).toFixed(2)}
                        </div>
                        <div className="col-span-2 flex justify-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.product._id, -1)}
                            disabled={updating || item.quantity <= 1}
                            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 disabled:opacity-50"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product._id, 1)}
                            disabled={updating}
                            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 disabled:opacity-50"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <div className="col-span-2 flex justify-end gap-4 items-center">
                          <span className="font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeItem(item.product._id)}
                            disabled={updating}
                            className="p-2 text-red-600 hover:text-red-800 rounded-lg disabled:opacity-50"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              disabled={cartItems.length === 0 || updating}
              className="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
            >
              {updating ? "Processing..." : "Proceed to Checkout"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
