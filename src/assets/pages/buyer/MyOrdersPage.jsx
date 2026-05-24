import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ChevronRight, Loader2 } from "lucide-react";
import { orderAPI } from "../../../services/apiHelpers";
import toast from "react-hot-toast";
import PageLayout from "../../components/PageLayout";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await orderAPI.getAll();
        if (cancelled) return;
        if (res.data?.status && Array.isArray(res.data.orders)) {
          setOrders(res.data.orders);
        } else {
          setOrders([]);
        }
      } catch (e) {
        if (!cancelled) {
          toast.error(e.response?.data?.message || "Could not load orders");
          setOrders([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center py-16">
        <Loader2 className="animate-spin text-slate-700" size={40} />
      </div>
    );
  }

  return (
    <PageLayout
      maxWidthClass="max-w-4xl"
      title="Your orders"
      description="Track purchases and open items for details."
    >
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <Package className="mx-auto h-14 w-14 text-slate-300 mb-4" />
          <p className="text-slate-700 font-medium mb-2">No orders yet</p>
          <p className="text-slate-500 text-sm mb-6">
            When you check out, your orders will show up here.
          </p>
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-2.5 text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Browse products
            <ChevronRight size={18} />
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li
              key={order._id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-slate-300 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Order
                  </p>
                  <p className="font-mono text-sm text-slate-900 mt-0.5">
                    {String(order._id).slice(-12)}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">
                    {order.items?.length ?? 0} item(s) · Status:{" "}
                    <span className="font-medium capitalize">
                      {order.status || "pending"}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-slate-900">
                    ${Number(order.totalAmount || 0).toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>
              </div>
              {order.items?.[0]?.product?._id && (
                <Link
                  to={`/product/${order.items[0].product._id}`}
                  className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  View product
                  <ChevronRight size={16} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </PageLayout>
  );
}
