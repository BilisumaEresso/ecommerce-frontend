import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cartAPI } from "../../../services/apiHelpers";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  CreditCard,
  Package,
  Truck,
  Shield,
  Gift,
  ChevronRight,
  Loader2,
} from "lucide-react";

export default function CartPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      const responseData = response.data;

      if (responseData.status && responseData.data) {
        setCart(responseData.data);
      } else {
        setCart(null);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, change) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setUpdating(true);
      const currentItem = cart.items?.find(
        (item) => item.product._id === productId
      );
      if (!currentItem) return;

      const newQuantity = Math.max(1, currentItem.quantity + change);

      if (
        newQuantity >
        (currentItem.product.quantity || currentItem.product.stock || 0)
      ) {
        alert(
          `Only ${
            currentItem.product.quantity || currentItem.product.stock || 0
          } items available in stock`
        );
        return;
      }

      await cartAPI.updateCartItem(productId, newQuantity);
      await fetchCart(); // Refresh cart data
    } catch (error) {
      console.error("Failed to update quantity:", error);
      alert(
        error.response?.data?.message ||
          "Failed to update quantity. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const removeItem = async (productId) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setUpdating(true);
      await cartAPI.removeFromCart(productId);
      await fetchCart(); // Refresh cart data
    } catch (error) {
      console.error("Failed to remove item:", error);
      alert(
        error.response?.data?.message ||
          "Failed to remove item. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!confirm("Are you sure you want to clear your cart?")) return;

    try {
      setUpdating(true);
      await cartAPI.clearCart();
      setCart(null);
    } catch (error) {
      console.error("Failed to clear cart:", error);
      alert(
        error.response?.data?.message ||
          "Failed to clear cart. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const applyCoupon = () => {
    if (!couponCode.trim()) {
      alert("Please enter a coupon code");
      return;
    }

    // Mock coupon validation (replace with your coupon API)
    const validCoupons = {
      SAVE10: { discount: 10, type: "percentage", minOrder: 50 },
      FREESHIP: { discount: 5.99, type: "fixed", minOrder: 30 },
    };

    const coupon = validCoupons[couponCode.toUpperCase()];
    if (coupon) {
      const subtotal = cart ? cart.totalPrice || 0 : 0;
      if (subtotal >= coupon.minOrder) {
        setAppliedCoupon(coupon);
        alert("Coupon applied successfully!");
      } else {
        alert(`Minimum order of $${coupon.minOrder} required for this coupon`);
      }
    } else {
      alert("Invalid coupon code");
    }
  };

  const calculateDiscount = () => {
    if (!appliedCoupon || !cart) return 0;

    const subtotal = cart.totalPrice || 0;
    if (appliedCoupon.type === "percentage") {
      return (subtotal * appliedCoupon.discount) / 100;
    }
    return appliedCoupon.discount;
  };

  // Calculate order summary
  const subtotal = cart ? cart.totalPrice || 0 : 0;
  const discount = calculateDiscount();
  const shipping = subtotal > 100 ? 0 : 5.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal - discount + shipping + tax;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!cart || !cart.items || cart.items.length === 0) {
      alert("Your cart is empty");
      return;
    }

    navigate("/checkout");
  };

  const continueShopping = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const cartItems = cart?.items || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Shopping Cart
              </h1>
              <p className="text-gray-600 mt-2">
                {cartItems.length} {cartItems.length === 1 ? "item" : "items"}{" "}
                in your cart
              </p>
            </div>
            {cartItems.length > 0 && (
              <div className="flex items-center gap-4">
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-800"
                  disabled={updating}
                >
                  {updating ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Clear Cart"
                  )}
                </button>
                <button
                  onClick={continueShopping}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                >
                  <ArrowLeft size={20} />
                  <span>Continue Shopping</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <ShoppingCart
                  size={64}
                  className="mx-auto text-gray-300 mb-4"
                />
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
              <div className="bg-white rounded-xl shadow-sm">
                {/* Cart Header */}
                <div className="p-6 border-b">
                  <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-500">
                    <div className="col-span-6">Product</div>
                    <div className="col-span-2 text-center">Price</div>
                    <div className="col-span-2 text-center">Quantity</div>
                    <div className="col-span-2 text-center">Total</div>
                  </div>
                </div>

                {/* Cart Items List */}
                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div
                      key={item.product?._id || item._id}
                      className="p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="grid grid-cols-12 gap-4 items-center">
                        {/* Product Info */}
                        <div className="col-span-6 flex items-center gap-4">
                          <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                            {item.product?.photo?.[0]?.signedUrl ? (
                              <img
                                src={item.product.photo[0].signedUrl}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <Package size={24} />
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800">
                              {item.product?.name || "Unknown Product"}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {item.product?.category?.name || "Uncategorized"}
                            </p>
                            <p className="text-sm text-green-600">
                              In stock: {item.product?.quantity || 0}
                            </p>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="col-span-2 text-center">
                          <div className="space-y-1">
                            <p className="font-medium text-gray-800">
                              $
                              {(item.price || item.product?.price || 0).toFixed(
                                2
                              )}
                            </p>
                            {item.product?.originalPrice > item.price && (
                              <p className="text-sm text-gray-400 line-through">
                                ${item.product.originalPrice.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="col-span-2">
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(item.product?._id, -1)
                              }
                              disabled={updating || item.quantity <= 1}
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-12 text-center font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product?._id, 1)
                              }
                              disabled={updating}
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Total & Actions */}
                        <div className="col-span-2 flex items-center justify-end gap-4">
                          <p className="font-medium text-gray-800">
                            $
                            {(
                              (item.price || item.product?.price || 0) *
                              item.quantity
                            ).toFixed(2)}
                          </p>
                          <button
                            onClick={() => removeItem(item.product?._id)}
                            disabled={updating}
                            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg disabled:opacity-50"
                          >
                            {updating ? (
                              <Loader2 className="animate-spin" size={18} />
                            ) : (
                              <Trash2 size={18} />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                <Truck className="mx-auto text-blue-600 mb-2" size={24} />
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-gray-500">On orders over $100</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                <Shield className="mx-auto text-green-600 mb-2" size={24} />
                <p className="text-sm font-medium">Secure Payment</p>
                <p className="text-xs text-gray-500">100% secure</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                <Package className="mx-auto text-purple-600 mb-2" size={24} />
                <p className="text-sm font-medium">Easy Returns</p>
                <p className="text-xs text-gray-500">30-day policy</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                <Gift className="mx-auto text-pink-600 mb-2" size={24} />
                <p className="text-sm font-medium">Gift Cards</p>
                <p className="text-xs text-gray-500">Available</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Order Summary
              </h2>

              {/* Coupon Code */}
              <div className="mb-6">
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-4 bg-gray-800 text-white rounded-lg hover:bg-gray-900"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-sm text-green-700">
                      Coupon applied: -${discount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => setAppliedCoupon(null)}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-green-600">
                      -${discount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Including VAT</p>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0 || updating}
                className={`w-full py-4 rounded-lg font-medium text-white transition-colors ${
                  cartItems.length === 0 || updating
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {updating ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    Processing...
                  </span>
                ) : isAuthenticated ? (
                  <span className="flex items-center justify-center">
                    Proceed to Checkout
                    <ChevronRight className="ml-2" size={20} />
                  </span>
                ) : (
                  "Login to Checkout"
                )}
              </button>

              {/* Payment Methods */}
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600 mb-3">We accept</p>
                <div className="flex gap-2">
                  <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                    <CreditCard size={16} className="text-gray-600" />
                  </div>
                  <div className="text-xs text-gray-500">
                    Visa • MasterCard • Amex • PayPal • Apple Pay
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cart Tips */}
        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h3 className="font-semibold text-blue-800 mb-3">Shopping Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <ShoppingBag className="text-blue-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-blue-800">Free Returns</p>
                <p className="text-sm text-blue-700">
                  Return within 30 days for a full refund
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="text-blue-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-blue-800">Package Protection</p>
                <p className="text-sm text-blue-700">
                  We guarantee safe delivery
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-blue-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-blue-800">Price Match</p>
                <p className="text-sm text-blue-700">
                  Find it cheaper? We'll match it
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
