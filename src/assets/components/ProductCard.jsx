import { Star, ShoppingCart } from "lucide-react";
import { cartAPI } from "../../services/apiHelpers";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ProductCard = ({ product, badge }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const imageUrl =
    product?.photo?.length > 0
      ? product.photo[0].signedUrl
      : "/placeholder-product.svg";

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      await cartAPI.addToCart({
        productId: product._id,
      });
      toast.success("Added to cart");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div
        onClick={() => navigate(`/product/${product._id}`)}
        className="aspect-[4/5] relative flex items-center justify-center cursor-pointer bg-gradient-to-br from-slate-50 to-slate-100 p-6 overflow-hidden"
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        {badge && (
          <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm z-10">
            {badge}
          </span>
        )}

        {/* Sold Out Overlay */}
        {product.quantity === 0 && (
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="px-4 py-2 bg-red-500/90 text-white text-xs font-bold uppercase rounded-full shadow-lg">
              Sold Out
            </span>
          </div>
        )}

        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300" />
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <h2 className="text-base font-bold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
            {product.category?.name || "Uncategorized"}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={14}
                className={
                  i <= product.averageRating
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-200"
                }
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            ({product.rateNumber || 0})
          </span>
        </div>

        {/* Price & Cart Button */}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="text-lg font-black text-slate-900">
            ${Number(product.price).toFixed(2)}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={product.quantity === 0}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
            title="Add to Cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
