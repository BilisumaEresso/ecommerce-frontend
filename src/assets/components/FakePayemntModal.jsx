import { Dialog } from "@headlessui/react";
import { CreditCard } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { orderAPI } from "../../services/apiHelpers";

export default function FakePaymentModal({ open, onClose, onPay },orderId) {
  const [loading, setLoading] = useState(false);

  const payNow = async(orderId) => {
try{
    setLoading(true);
    setLoading(true);
   await orderAPI.payNow(orderId)
    setTimeout(() => {
      onPay();
      setLoading(false);
    }, 1500);
    toast.success("transaction successful")
}catch(error){
    toast.error(error?.message||"failed to forward payment")
    setLoading(false);
}
    setLoading(true);
    setTimeout(() => {
      onPay();
      setLoading(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white rounded-xl p-6 w-full max-w-sm">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Credit Card Payment
          </Dialog.Title>

          <div className="flex items-center gap-3 mb-6">
            <CreditCard />
            <span>Visa •••• 4242</span>
          </div>

          <button
            onClick={() => payNow(orderId)}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
