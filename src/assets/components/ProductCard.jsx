// TODO : done with Product card
import { Star } from "lucide-react";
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
        productId: product._id
      });
      toast.success("Added to cart");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-slate-300/80 transition-all duration-300">
      <div
        onClick={() => navigate(`/product/${product._id}`)}
        className="h-72 flex items-center justify-center cursor-pointer bg-slate-50 p-3 relative"
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="rounded-md max-h-full object-contain"
        />

        {badge && (
          <span className="absolute top-3 left-3 bg-amber-400 text-amber-950 text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
            {badge}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-900 line-clamp-2 leading-snug">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={16}
              className={
                i <= product.averageRating
                  ? "text-yellow-400 fill-yellow-300"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="text-gray-500 text-sm">({product.rateNumber})</span>
        </div>

        {/* Price */}
        <div className="text-lg font-bold text-slate-900">
          ${Number(product.price).toFixed(2)}
        </div>

        {/* Stock info (optional but professional) */}
        {product.quantity === 0 && (
          <span className="text-sm text-red-500">Out of stock</span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleAddToCart();
          }}
          disabled={product.quantity === 0}
          className="mt-2 w-full bg-slate-900 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
