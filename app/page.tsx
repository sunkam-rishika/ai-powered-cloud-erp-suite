import DashboardLayout from "@/layouts/DashboardLayout";

export default function Home() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold">
          AI-Powered Cloud ERP Suite
        </h1>

        <p className="text-gray-500 mt-3">
          Enterprise Intelligent Resource Planning Platform
        </p>
      </div>
    </DashboardLayout>
  );
}