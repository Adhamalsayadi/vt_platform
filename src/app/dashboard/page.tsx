import {
  Search,
  Bell,
  User,
  Eye,
  Headphones,
  MoreHorizontal,
} from "lucide-react";
import Image from "next/image";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="font-bold text-2xl">
            V<span className="text-brand-yellow">T</span>{" "}
            <span className="ml-2 text-xs text-gray-400 font-normal uppercase tracking-wider">
              Vendor & Tender
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <div className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-widest">
            Platform
          </div>
          <SidebarLink active label="Clients" />
          <SidebarLink label="Suppliers" />
          <SidebarLink label="Enquiries" />
          <SidebarLink label="Ads" />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex items-center gap-6">
            <button className="bg-brand-yellow hover:bg-yellow-400 transition-colors text-black px-5 py-2 rounded-lg text-sm font-bold shadow-sm">
              Post an enquiry
            </button>
            <div className="relative cursor-pointer">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300 overflow-hidden cursor-pointer">
              {/* Placeholder Avatar */}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-auto p-8">
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-black font-medium">Clients</span>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold">Clients List</h2>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-50 rounded">
                  <Search size={18} className="text-gray-400" />
                </button>
                <button className="p-2 hover:bg-gray-50 rounded">
                  <MoreHorizontal size={18} className="text-gray-400" />
                </button>
              </div>
            </div>

            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th className="py-4 px-6">#</th>
                  <th className="py-4 px-6">COMPANY NAME</th>
                  <th className="py-4 px-6">CODE</th>
                  <th className="py-4 px-6 text-center">VTM STATUS</th>
                  <th className="py-4 px-6 text-center">ADMIN STATUS</th>
                  <th className="py-4 px-6 text-center">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <TableRow
                  id="1"
                  name="Company name test"
                  code="SA-CL-238RX200E"
                  vtm="rejected"
                  admin="pending"
                />
                <TableRow
                  id="2"
                  name="Company name 2"
                  code="SA-CL-238RX200S"
                  vtm="approved"
                  admin="approved"
                />
                <TableRow
                  id="3"
                  name="Company name 3"
                  code="SA-CL-238RX200C"
                  vtm="pending"
                  admin="pending"
                />
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ label, active }: { label: string; active?: boolean }) {
  return (
    <div
      className={`px-4 py-3 rounded-lg cursor-pointer flex items-center gap-3 transition-colors ${
        active
          ? "bg-gray-100 font-bold text-black"
          : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      <User size={18} />
      {label}
    </div>
  );
}
interface TableRowProps {
  id: string;
  name: string;
  code: string;
  vtm: "approved" | "rejected" | "pending";
  admin: "approved" | "rejected" | "pending";
}
function TableRow({ id, name, code, vtm, admin }: TableRowProps) {
  const getStatusStyle = (status: string) => {
    if (status === "approved")
      return "text-emerald-700 bg-emerald-50 border-emerald-200";
    if (status === "rejected") return "text-red-700 bg-red-50 border-red-200";
    return "text-amber-700 bg-amber-50 border-amber-200";
  };

  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="py-4 px-6 text-gray-400">{id}</td>
      <td className="py-4 px-6 font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 cursor-pointer hover:decoration-brand-yellow">
        {name}
      </td>
      <td className="py-4 px-6 text-gray-500 font-mono text-xs">{code}</td>
      <td className="py-4 px-6 text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyle(
            vtm
          )} capitalize`}
        >
          {vtm}
        </span>
      </td>
      <td className="py-4 px-6 text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyle(
            admin
          )} capitalize`}
        >
          {admin}
        </span>
      </td>
      <td className="py-4 px-6">
        <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 hover:text-brand-yellow text-gray-400 transition-colors">
            <Eye size={18} />
          </button>
          <button className="p-1 hover:text-brand-yellow text-gray-400 transition-colors">
            <Headphones size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}
