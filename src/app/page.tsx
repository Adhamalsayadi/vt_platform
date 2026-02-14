import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import Footer from "../components/layout/Footer";
import {
  Settings,
  Truck,
  Package,
  Lightbulb,
  CheckSquare,
  ShieldCheck,
  Database,
  UserCheck,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="relative w-full pt-32 pb-40 overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg
            viewBox="0 0 1440 600"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full min-w-360"
          >
            <Image
              src="../../public/vector.svg"
              alt=""
              width={1440}
              height={100}
              className="w-full h-auto"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-[#1F2937] leading-tight">
            Providing you with <br />
            Your <span className="text-[#FCD34D]">Enquiries</span> Supporting
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mb-24">
        <h2 className="text-3xl font-bold text-brand-dark mb-2">
          What we provide?
        </h2>
        <p className="text-gray-500 mb-12">
          Providing high quality in-order to be day-to-day updated
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ServiceCard
            icon={<Settings className="text-red-500" />}
            title="Services"
          />
          <ServiceCard
            icon={<Truck className="text-orange-500" />}
            title="Rental"
          />
          <ServiceCard
            icon={<Package className="text-green-500" />}
            title="Products"
          />
          <ServiceCard
            icon={<Lightbulb className="text-yellow-500" />}
            title="Man power"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-center relative min-h-[600px]">
        <div className="hidden md:flex flex-col gap-8 absolute left-0 lg:left-10 top-1/2 -translate-y-1/2 z-0">
          <FeatureCard
            icon={<Database className="text-blue-600" />}
            text="Understand the market need and the available sources..."
          />
          <FeatureCard
            icon={<CheckSquare className="text-blue-600" />}
            text="Experience in executing typical and technical complex project."
          />
        </div>

        <div className="relative z-10 w-full max-w-[400px]">
          <div className="bg-brand-yellow rounded-[40px] border-4 border-black p-8 relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-4xl font-extrabold text-right mb-32 pr-4 leading-tight">
              Why to <br />
              choose <br />
              VnT?
            </h3>
            <div className="h-40 bg-yellow-200/50 rounded-xl flex items-end justify-center pb-2 text-xs text-gray-600 border border-black/10">
              Cartoon Illustration Area
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-8 absolute right-0 lg:right-10 top-1/2 -translate-y-1/2 z-0">
          <FeatureCard
            icon={<ShieldCheck className="text-blue-600" />}
            text="Strong and Long-term cooperation with the clients."
          />
          <FeatureCard
            icon={<Database className="text-blue-600" />}
            text="Efficient and effective system in management"
          />
          <FeatureCard
            icon={<UserCheck className="text-blue-600" />}
            text="Highly experienced and professionals personal."
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ServiceCard({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
      <span className="font-bold text-lg text-gray-800">{title}</span>
    </div>
  );
}

function FeatureCard({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="bg-gray-50/80 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-gray-100 max-w-xs flex items-start gap-3 hover:scale-105 transition-transform">
      <div className="mt-1">{icon}</div>
      <p className="text-xs font-semibold text-gray-700 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
