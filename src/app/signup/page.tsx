"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { MapPin, Check } from "lucide-react";

// Define the shape of the server action response
interface ActionResponse {
  message: string;
}

// Server Action
async function registerUser(
  _prevState: ActionResponse | null,
  _formData: FormData
): Promise<ActionResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { message: "Success" };
}

export default function Signup() {
  // state will be null initially, then ActionResponse
  const [state, formAction] = useActionState(registerUser, null);

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Sidebar - Dark Mode */}
      <aside className="hidden lg:flex w-1/4 bg-[#1F1F1F] text-white p-10 flex-col justify-between">
        <div>
          <div className="font-bold text-3xl mb-16">
            V<span className="text-brand-yellow">T</span>
          </div>

          <div className="relative space-y-10 pl-4">
            <div className="absolute left-[23px] top-3 bottom-3 w-0.5 bg-gray-700 -z-10"></div>
            <StepItem label="User info" status="completed" />
            <StepItem label="Basic Info" status="active" />
            <StepItem label="Services question" status="pending" />
            <StepItem label="Contact Details" status="pending" />
            <StepItem label="Final Step" status="pending" />
          </div>
        </div>
        <div className="text-xs text-gray-500">
          {state?.message === "Success"
            ? "Account Created!"
            : "© 2026 VnT Platform"}
        </div>
      </aside>

      {/* Main Form Area */}
      <main className="flex-1 overflow-y-auto p-8 lg:p-16 relative">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-end mb-12">
            <button className="text-gray-600 font-medium hover:text-black transition">
              Already have an account?{" "}
              <span className="text-brand-yellow font-bold ml-2">Log in</span>
            </button>
          </div>

          <div className="bg-white">
            <h2 className="text-brand-yellow font-medium text-lg mb-8">
              Basic info
            </h2>

            <form action={formAction} className="space-y-8">
              <InputGroup
                name="companyName"
                label="1. What is the company name? (Trade marking mark name)*"
              />
              <InputGroup
                name="crNumber"
                label="2. What is CR.No of the company? (10 digits)*"
              />
              <InputGroup
                name="experience"
                label="3. What is the years of experience of the company?*"
              />

              <div className="space-y-2">
                <label className="text-gray-700 font-medium text-sm">
                  4. What is the location of the company?*
                </label>
                <div className="relative group">
                  <input
                    name="location"
                    type="text"
                    required
                    className="w-full bg-gray-50 p-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all"
                  />
                  <MapPin className="absolute right-4 top-4 text-brand-yellow w-5 h-5 group-focus-within:text-yellow-600 transition-colors" />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <SubmitButton />
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-brand-yellow hover:bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold text-sm shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? "Saving..." : "Next Step"}
    </button>
  );
}

interface StepItemProps {
  label: string;
  status: "completed" | "active" | "pending";
}

function StepItem({ label, status }: StepItemProps) {
  const isCompleted = status === "completed";
  const isActive = status === "active";

  return (
    <div className="flex items-center gap-4">
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          isCompleted
            ? "bg-white border-white"
            : isActive
            ? "border-brand-yellow bg-transparent"
            : "border-gray-600 bg-transparent"
        }`}
      >
        {isCompleted && <Check size={12} className="text-black" />}
        {isActive && (
          <div className="w-2.5 h-2.5 bg-brand-yellow rounded-full" />
        )}
      </div>
      <span
        className={`text-sm tracking-wide ${
          isActive ? "text-white font-bold" : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function InputGroup({ label, name }: { label: string; name: string }) {
  return (
    <div className="space-y-3">
      <label className="text-gray-700 font-medium text-sm">{label}</label>
      <input
        name={name}
        type="text"
        required
        className="w-full bg-gray-50 p-4 rounded-xl border border-transparent focus:bg-white focus:border-brand-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all"
      />
    </div>
  );
}
