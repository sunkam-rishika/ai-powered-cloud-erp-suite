import Sidebar from "@/components/common/Sidebar";
import Navbar from "@/components/common/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main className="flex-1 overflow-y-auto bg-gray-100 p-6">

          {children}

        </main>

      </div>

    </div>
  );
}