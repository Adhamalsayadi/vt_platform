import Navbar from "@/components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Search, ChevronDown } from "lucide-react";

export default function Enquiries() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-dark mb-3">
            Updated Enquiries
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Sharing your own needs or adding a price is an important step to
            help you find the best deal.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-gray-50 p-3 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between mb-12 shadow-sm border border-gray-100">
          <div className="relative flex-1 w-full md:w-auto">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search for products or services..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-brand-yellow focus:ring-4 focus:ring-yellow-50 outline-none transition-all"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {[
              "All categories",
              "Subcategories",
              "Select time",
              "Client rate",
              "VT rate",
            ].map((filter) => (
              <button
                key={filter}
                className="bg-white hover:bg-gray-50 px-4 py-3 rounded-xl text-sm font-medium border border-gray-200 text-gray-700 whitespace-nowrap flex items-center gap-2 transition-colors"
              >
                {filter} <ChevronDown size={14} className="text-gray-400" />
              </button>
            ))}
          </div>

          <button className="bg-brand-yellow hover:bg-yellow-400 text-black px-8 py-3 rounded-xl text-sm font-bold shadow-sm transition-all w-full md:w-auto">
            Search
          </button>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Tab label="Services" icon="🛠️" active />
          <Tab label="Rental" icon="🏗️" />
          <Tab label="Products" icon="📦" />
          <Tab label="Man power" icon="💡" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="group border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 bg-white flex flex-col items-center text-center"
            >
              <h3 className="font-bold text-gray-800 text-lg mb-1">
                Cleaning tools
              </h3>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-6">
                Exploration
              </span>

              {/* Circle Image Wrapper */}
              <div className="w-36 h-36 rounded-full overflow-hidden mb-6 bg-gray-100 p-1 border border-gray-100 group-hover:border-brand-yellow transition-colors flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">
                  Image
                </div>
              </div>

              <button className="w-full bg-brand-yellow hover:bg-yellow-400 py-3 rounded-xl font-bold text-sm mt-auto shadow-sm transition-colors">
                Submit your price
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

interface TabProps {
  label: string;
  icon: string;
  active?: boolean;
}

function Tab({ label, icon, active }: TabProps) {
  return (
    <button
      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
        active
          ? "bg-black text-white shadow-lg"
          : "bg-gray-50 text-gray-600 hover:bg-white hover:shadow-md"
      }`}
    >
      <span>{icon}</span> {label}
    </button>
  );
}
