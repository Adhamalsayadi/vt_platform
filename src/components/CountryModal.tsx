"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";

const countries = [
  { id: "sa", name: "Saudi Arabia", flagSrc: "/Saudi_arabia_flag.png" },
  { id: "bh", name: "Bahrain", flagSrc: "/Bahrain_flag.png" },
];

export default function CountryModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState("sa");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md relative animate-in zoom-in duration-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
          Change country
        </h2>

        <div className="flex justify-center gap-6 mb-10">
          {countries.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all w-36 ${
                selected === c.id
                  ? "border-[#FCD34D] bg-yellow-50 shadow-md scale-105"
                  : "border-gray-100 hover:border-gray-200 bg-white hover:shadow-sm"
              }`}
            >
              <div className="relative w-20 h-14 shadow-sm rounded overflow-hidden">
                <Image
                  src={c.flagSrc}
                  alt={`${c.name} flag`}
                  fill
                  className="object-cover"
                />
              </div>
              <span
                className={`text-sm font-bold ${
                  selected === c.id ? "text-black" : "text-gray-600"
                }`}
              >
                {c.name}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-[#FCD34D] hover:bg-yellow-400 text-black font-bold py-4 rounded-xl shadow-sm transition-colors active:scale-95"
        >
          Save
        </button>
      </div>
    </div>
  );
}
