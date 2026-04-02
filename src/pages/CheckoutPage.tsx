// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { X, CreditCard, Banknote, CheckCircle } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // Checkout data tipi
// interface CheckoutData {
//   serviceId: string;
//   price: number;
// }

// const CheckoutPage: React.FC = () => {
//   const navigate = useNavigate();
//   const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
//   const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
//   const [isPaid, setIsPaid] = useState(false);

//   useEffect(() => {
//     const data = localStorage.getItem("checkout");
//     if (data) {
//       setCheckoutData(JSON.parse(data));
//     } else {
//       // Agar localStorage bo'sh bo'lsa, test ma'lumot qo'yamiz
//       const defaultData = { serviceId: "Test Xizmat", price: 50000 };
//       setCheckoutData(defaultData);
//       localStorage.setItem("checkout", JSON.stringify(defaultData));
//     }
//   }, []);

//   const handlePayment = () => {
//     // Bu yerga real to'lov integratsiyasi (Stripe, PayPal, Click.uz) qo'yiladi
//     setIsPaid(true);
//     setTimeout(() => navigate("/success"), 1500);
//   };

//   return (
//     <main className="flex items-center justify-center w-full min-h-screen p-4 bg-gray-50">
//       <AnimatePresence>
//         {!isPaid && checkoutData && (
//           <motion.div
//             className="w-full max-w-lg p-6 space-y-6 bg-white shadow-xl rounded-2xl"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 20 }}
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-2xl font-bold text-gray-900">To‘lov sahifasi</h2>
//               <button
//                 onClick={() => navigate(-1)}
//                 className="p-1 rounded-full hover:bg-gray-200"
//               >
//                 <X className="w-5 h-5 text-gray-600" />
//               </button>
//             </div>

//             {/* Service Info */}
//             <div className="flex items-center justify-between p-4 bg-gray-100 rounded-xl">
//               <div>
//                 <h3 className="font-semibold text-gray-900">
//                   {checkoutData.serviceId}
//                 </h3>
//                 <p className="text-sm text-gray-500">Tanlangan xizmat</p>
//               </div>
//               <div className="text-lg font-semibold text-gray-900">
//                 {checkoutData.price.toLocaleString()} UZS
//               </div>
//             </div>

//             {/* Payment Methods */}
//             <div className="space-y-2">
//               <h4 className="font-semibold text-gray-700">To‘lov usuli</h4>
//               <div className="flex gap-4">
//                 <button
//                   onClick={() => setPaymentMethod("card")}
//                   className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 ${
//                     paymentMethod === "card"
//                       ? "border-teal-600 bg-teal-50"
//                       : "border-gray-300 bg-white"
//                   }`}
//                 >
//                   <CreditCard className="w-5 h-5 text-gray-700" />
//                   Kartadan to‘lash
//                 </button>
//                 <button
//                   onClick={() => setPaymentMethod("cash")}
//                   className={`flex-1 p-3 rounded-xl border flex items-center justify-center gap-2 ${
//                     paymentMethod === "cash"
//                       ? "border-teal-600 bg-teal-50"
//                       : "border-gray-300 bg-white"
//                   }`}
//                 >
//                   <Banknote className="w-5 h-5 text-gray-700" />
//                   Naqd to‘lov
//                 </button>
//               </div>
//             </div>

//             {/* Pay Button */}
//             <button
//               onClick={handlePayment}
//               className="w-full py-3 mt-4 font-semibold text-white transition bg-teal-600 rounded-xl hover:bg-teal-700"
//             >
//               To‘lovni amalga oshirish
//             </button>
//           </motion.div>
//         )}

//         {/* Payment Success */}
//         {isPaid && (
//           <motion.div
//             className="flex flex-col items-center justify-center w-full max-w-md p-6 space-y-4 bg-white shadow-xl rounded-2xl"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.95 }}
//           >
//             <CheckCircle className="w-16 h-16 text-green-500" />
//             <h3 className="text-xl font-bold text-gray-900">
//               To‘lov muvaffaqiyatli amalga oshirildi!
//             </h3>
//             <p className="text-center text-gray-500">
//               Sizning xizmatingiz tasdiqlandi. Keyingi qadamlar bo‘yicha ma’lumotlar
//               elektron pochtangizga yuborildi.
//             </p>
//             <button
//               onClick={() => navigate("/")}
//               className="px-6 py-2 mt-4 text-white transition bg-teal-600 rounded-xl hover:bg-teal-700"
//             >
//               Bosh sahifaga qaytish
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </main>
//   );
// };

// export default CheckoutPage;





import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, CreditCard, Banknote, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import CardPayment from './CardPayment';
import CashPayment from './CashPayment';

interface CheckoutData {
  serviceId: string;
  price: number;
}

const CheckoutPage: React.FC = () => {

  const navigate = useNavigate();

  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");

  const [step, setStep] = useState<"main" | "card" | "cash">("main");
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {

    const data = localStorage.getItem("checkout");

    if (data) {
      setCheckoutData(JSON.parse(data));
    }

  }, []);

  const handlePaymentClick = () => {

    if (paymentMethod === "card") {
      setStep("card");
    } else {
      setStep("cash");
    }

  };

  const handleSuccess = () => {

    setIsPaid(true);

    setTimeout(() => navigate("/success"), 1500);

  };

  return (

    <main className="flex items-center justify-center w-full min-h-screen p-4 bg-gray-50">

      <AnimatePresence>

        {/* MAIN PAGE */}
        {step === "main" && checkoutData && !isPaid && (

          <motion.div
            className="w-full max-w-lg p-6 space-y-6 bg-white shadow-xl rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >

            <div className="flex justify-between">

              <h2 className="text-2xl font-bold">
                To‘lov sahifasi
              </h2>

              <button onClick={() => navigate(-1)}>
                <X />
              </button>

            </div>

            <div className="flex justify-between p-4 bg-gray-100 rounded-xl">

              <div>
                <h3 className="font-semibold">
                  {checkoutData.serviceId}
                </h3>

                <p className="text-sm text-gray-500">
                  Tanlangan xizmat
                </p>
              </div>

              <div className="font-semibold">
                {checkoutData.price} UZS
              </div>

            </div>

            <div className="flex gap-4">

              <button
                onClick={() => setPaymentMethod("card")}
                className={`flex-1 p-3 border rounded-xl flex items-center justify-center gap-2 ${
                  paymentMethod === "card"
                    ? "border-teal-600 bg-teal-50"
                    : "border-gray-300"
                }`}
              >
                <CreditCard /> Card
              </button>

              <button
                onClick={() => setPaymentMethod("cash")}
                className={`flex-1 p-3 border rounded-xl flex items-center justify-center gap-2 ${
                  paymentMethod === "cash"
                    ? "border-teal-600 bg-teal-50"
                    : "border-gray-300"
                }`}
              >
                <Banknote /> Cash
              </button>

            </div>

            <button
              onClick={handlePaymentClick}
              className="w-full py-3 font-semibold text-white bg-teal-600 rounded-xl"
            >
              To‘lovni amalga oshirish
            </button>

          </motion.div>
        )}

        {/* CARD */}
        {step === "card" && (
          <CardPayment
            onBack={() => setStep("main")}
            onSuccess={handleSuccess}
          />
        )}

        {/* CASH */}
        {step === "cash" && (
          <CashPayment
            onBack={() => setStep("main")}
            onSuccess={handleSuccess}
          />
        )}

        {/* SUCCESS */}
        {isPaid && (
          <motion.div
            className="flex flex-col items-center p-6 space-y-4 bg-white shadow-xl rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >

            <CheckCircle className="w-16 h-16 text-green-500" />

            <h3 className="text-xl font-bold">
              To‘lov muvaffaqiyatli!
            </h3>

          </motion.div>
        )}

      </AnimatePresence>

    </main>
  );
};

export default CheckoutPage;