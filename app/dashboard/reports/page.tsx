"use client";

import {
  FileText,
  Calendar,
  Download,
  FileSpreadsheet,
  Plus,
} from "lucide-react";

const reports = [
  {
    id: 1,
    title: "Q2 Income Statement",
    date: "Updated Jun 08, 2026",
    size: "2.4 MB",
    file: "/reports/q2-income-statement.pdf",
  },

  {
    id: 2,
    title: "Cash Flow Statement",
    date: "Updated Jun 07, 2026",
    size: "1.8 MB",
    file: "/reports/cash-flow.pdf",
  },

  {
    id: 3,
    title: "Balance Sheet",
    date: "Updated Jun 05, 2026",
    size: "2.1 MB",
    file: "/reports/balance-sheet.pdf",
  },
];

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-8">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold">
            Reports & Documents
          </h1>

          <p className="text-gray-500 mt-2">
            Generate, browse and export business reports across every department.
          </p>

        </div>

        <button
          className="
          flex items-center gap-2
          bg-blue-600
          text-white
          px-5 py-3
          rounded-xl
          hover:bg-blue-700"
        >

          <Plus size={18} />

          New Report

        </button>

      </div>


      {/* KPI Cards */}

      <div className="grid md:grid-cols-4 gap-6">

        <Card
          title="Total Reports"
          value="248"
          change="+9.1%"
          icon={<FileText />}
        />

        <Card
          title="Generated This Month"
          value="42"
          change="+15.3%"
          icon={<FileSpreadsheet />}
        />

        <Card
          title="Scheduled"
          value="18"
          change="+4%"
          icon={<Calendar />}
        />

        <Card
          title="Downloads"
          value="1,932"
          change="+22.7%"
          icon={<Download />}
        />

      </div>


      {/* Tabs */}

      <div className="flex gap-3">

        <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">

          Financial

        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-full">

          Payroll

        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-full">

          Inventory

        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-full">

          Employee

        </button>

        <button className="bg-gray-100 px-4 py-2 rounded-full">

          Forecast

        </button>

      </div>


      {/* Report Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        {reports.map((report) => (

          <div
            key={report.id}
            className="
            bg-white
            rounded-3xl
            shadow
            p-6"
          >

            <div className="flex gap-5">

              <div
                className="
                bg-blue-50
                p-4
                rounded-2xl"
              >

                <FileSpreadsheet className="text-blue-600" />

              </div>

              <div>

                <h2 className="text-xl font-semibold">

                  {report.title}

                </h2>

                <p className="text-gray-500 mt-1">

                  {report.date}

                </p>

                <p className="text-gray-400">

                  {report.size}

                </p>

              </div>

            </div>


            {/* Download Button */}

            <a
              href={report.file}
              download
              className="
              mt-6
              inline-flex
              items-center
              gap-2
              border
              px-4
              py-2
              rounded-xl
              hover:bg-gray-50"
            >

              <Download size={18} />

              Download

            </a>

          </div>

        ))}

      </div>

    </div>
  );
}



function Card({
  title,
  value,
  change,
  icon,
}: any) {

  return (

    <div
      className="
      bg-white
      rounded-3xl
      shadow
      p-6"
    >

      <div className="flex justify-between">

        <h3 className="text-gray-500">

          {title}

        </h3>

        <div
          className="
          bg-blue-50
          p-3
          rounded-xl"
        >

          {icon}

        </div>

      </div>

      <h1
        className="
        text-5xl
        font-bold
        mt-5"
      >

        {value}

      </h1>

      <p className="text-green-600 mt-4">

        ↗ {change}

      </p>

    </div>

  );

}