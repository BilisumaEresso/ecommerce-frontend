// TODO:finished cart page
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cartAPI, orderAPI } from "../../../services/apiHelpers";
import AddressModal from "../../components/AddressModal";
import FakePaymentModal from "../../components/FakePayemntModal";
import ClearCartModal from "../../components/ClearCartModal";
import { Trash2, Plus, Minus, Loader2, Package } from "lucide-react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
const [showAddressModal, setShowAddressModal] = useState(false);
const [showPaymentModal, setShowPaymentModal] = useState(false);
const [orderAddress, setOrderAddress] = useState(null);

   const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart({ items: [], totalPrice: 0 }); // fallback for unauthenticated users
      setLoading(false);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      if (response.data?.status && response.data.cart) {
        setCart(response.data.cart);
      } else {
        setCart({ items: [], totalPrice: 0 });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch cart");
      setCart({ items: [], totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, change) => {
    if (!isAuthenticated) return navigate("/login");

    setUpdating(true);
    try {
      const item = cart.items.find((i) => i.product._id === productId);
      if (!item) return;

      const newQty = Math.max(1, item.quantity + change);
      if (newQty > item.product.quantity) {
        toast.error(`Only ${item.product.quantity} items in stock`);
        return;
      }

      const response = await cartAPI.updateCartItem(productId, newQty);
      await fetchCart();
      toast.success(response.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  const removeItem = async (productId) => {
    if (!isAuthenticated) return navigate("/login");

    try {
      setUpdating(true);
      const response = await cartAPI.removeFromCart(productId);
      toast.success(response.data.message);

      await fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Remove failed");
    } finally {
      setUpdating(false);
    }
  };

const clearCart = async () => {
  if (!isAuthenticated) {
    navigate("/login");
    return;
  }

  if (updating) return;

  try {
    setUpdating(true);

    await cartAPI.clearCart();

    setCart({
      items: [],
      totalPrice: 0,
    });

    toast.success("Cart cleared successfully");
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to clear cart");
  } finally {
    setUpdating(false);
  }
};

   const placeOrder = () => {
     if (!cart || cart.items.length === 0) {
       toast.error("Cart is empty");
       return;
     }
     setShowAddressModal(true);
   };

   const handleAddressContinue = (addressId, newAddress) => {
     setOrderAddress({ addressId, newAddress });
     setShowAddressModal(false);
     setShowPaymentModal(true);
   };

   const handlePaymentSuccess = async () => {
     try {
       const payload = {};
       if (orderAddress?.newAddress) {
         const a = orderAddress.newAddress;
         const name =
           a.name && String(a.name).trim().length >= 4
             ? String(a.name).trim()
             : "Customer";
         payload.address = {
           name,
           phoneNumber:
             String(a.phoneNumber || "").trim() || "0000000000",
           city: a.city || "",
           state: a.state || "",
           postalCode: a.postalCode || "",
         };
         payload.phoneNumber = payload.address.phoneNumber;
       }
       await orderAPI.create(payload);
       toast.success("Order placed successfully");
       setShowPaymentModal(false);
       setOrderAddress(null);
       await fetchCart();
       navigate("/my-orders");
     } catch (err) {
       toast.error(
         err.response?.data?.message || err.message || "Order failed"
       );
     }
   };


  const continueShopping = () => navigate("/product");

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

  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Shopping Cart
            </h1>
            <p className="text-slate-600 mt-2">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in
              your cart
            </p>
          </div>
          {cartItems.length > 0 && (
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                disabled={updating}
                className={`px-6 py-2 flex gap-2 rounded-lg text-white transition
    ${
      updating
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-red-600 hover:bg-red-700"
    }`}
              >
                <Trash2 size={20} /> {updating ? "Clearing..." : "Clear Cart"}
              </button>
              <ClearCartModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={clearCart}
                updating={updating}
              />

              <button
                onClick={continueShopping}
                className="flex items-center bg-blue-500 gap-2 p-2 rounded-lg text-white hover:text-white/80 font-medium"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Your cart is empty
                </h2>
                <p className="text-gray-600 mb-6">
                  Add some items to get started!
                </p>
                <button
                  onClick={continueShopping}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    {/* Product Info */}
                    <div
                      onClick={() => navigate(`/product/${item.product._id}`)}
                      className="flex flex-col"
                    >
                      <h3 className="font-medium text-gray-800">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {item.product.desc}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        In stock: {item.product.quantity}
                      </p>
                    </div>

                    {/* Price & Quantity */}
                    <div className="flex items-center gap-6">
                      <div className="text-gray-800 font-medium">
                        ${item.price.toFixed(2)}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product._id, -1)}
                          disabled={updating || item.quantity <= 1}
                          className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-2 font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product._id, 1)}
                          disabled={updating}
                          className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product._id)}
                        disabled={updating}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6 sticky top-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Order Summary
              </h2>
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {/* Order Now Button */}
              <button
                onClick={placeOrder}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <AddressModal
        open={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        addresses={[]} // fetch from API later
        defaultAddress={null}
        onContinue={handleAddressContinue}
      />

      <FakePaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPay={handlePaymentSuccess}
      />
    </div>
  );
}
