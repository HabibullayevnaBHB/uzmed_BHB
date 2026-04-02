import React from "react";
import { motion } from "framer-motion";

interface Props {
  onBack: () => void;
  onSuccess: () => void;
}

const CashPayment: React.FC<Props> = ({ onBack, onSuccess }) => {
  return (
    <motion.div
      className="w-full max-w-md p-6 space-y-4 bg-white shadow-xl rounded-2xl"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h3 className="text-xl font-bold">
        Naqd to‘lov ma'lumotlari
      </h3>

      <input
        placeholder="Ismingiz"
        className="w-full p-3 border rounded-xl"
      />

      <input
        placeholder="Telefon raqam"
        className="w-full p-3 border rounded-xl"
      />

      {/* FISKAL CHEK RAQAMI */}
      <input
        placeholder="Fiskal chek raqami"
        className="w-full p-3 border rounded-xl"
      />

      <textarea
        placeholder="Qo‘shimcha izoh"
        className="w-full p-3 border rounded-xl"
      />

      <button
        onClick={onSuccess}
        className="w-full py-3 font-semibold text-white bg-teal-600 rounded-xl hover:bg-teal-700"
      >
        Chekni tasdiqlash
      </button>

      <button
        onClick={onBack}
        className="w-full text-gray-500"
      >
        Ortga
      </button>
    </motion.div>
  );
};

export default CashPayment;