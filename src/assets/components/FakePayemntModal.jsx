import { Dialog } from "@headlessui/react";
import { CreditCard, Loader2 } from "lucide-react";
import { useState } from "react";

export default function FakePaymentModal({ open, onClose, onPay }) {
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      onPay?.();
    }, 1000);
  };

  return (
    <Dialog open={open} onClose={() => !loading && onClose()} className="relative z-[60]">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" aria-hidden />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl border border-slate-200">
          <Dialog.Title className="text-lg font-semibold text-slate-900 mb-1">
            Demo checkout
          </Dialog.Title>
          <p className="text-sm text-slate-500 mb-6">
            No real card is charged. Confirm to place your order.
          </p>

          <div className="flex items-center gap-3 mb-6 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
            <CreditCard className="text-slate-700" size={22} />
            <span className="text-sm text-slate-700">Visa •••• 4242</span>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePay}
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Processing…
                </>
              ) : (
                "Pay now"
              )}
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
