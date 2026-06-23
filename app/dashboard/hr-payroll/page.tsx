"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  Users,
  UserCheck,
  CalendarDays,
  FileText,
} from "lucide-react";

const employeeGrowth = [
  { month: "Jan", emp: 650 },
  { month: "Feb", emp: 670 },
  { month: "Mar", emp: 690 },
  { month: "Apr", emp: 710 },
  { month: "May", emp: 740 },
  { month: "Jun", emp: 760 },
];

const departmentData = [
  { name: "Engineering", value: 248 },
  { name: "Sales", value: 162 },
  { name: "Operations", value: 134 },
  { name: "Support", value: 118 },
  { name: "Marketing", value: 99 },
];

const attendanceData = [
  { day: "Mon", present: 710, absent: 50 },
  { day: "Tue", present: 730, absent: 25 },
  { day: "Wed", present: 700, absent: 60 },
  { day: "Thu", present: 735, absent: 20 },
  { day: "Fri", present: 690, absent: 70 },
];

const COLORS = [
  "#2563eb",
  "#14b8a6",
  "#22c55e",
  "#f59e0b",
  "#8b5cf6",
];

const payroll = [
  {
    dept: "Engineering",
    headcount: 248,
    salary: "$3,720K",
    status: "Processed",
  },
  {
    dept: "Sales",
    headcount: 162,
    salary: "$1,944K",
    status: "Processed",
  },
  {
    dept: "Operations",
    headcount: 134,
    salary: "$1,340K",
    status: "Pending",
  },
  {
    dept: "Support",
    headcount: 118,
    salary: "$944K",
    status: "Processed",
  },
  {
    dept: "Marketing",
    headcount: 99,
    salary: "$1,089K",
    status: "Pending",
  },
];

export default function HRDashboard() {
  return (
    <div className="space-y-6 p-6">

      {/* Header */}

      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            HR & Payroll
          </h1>

          <p className="text-gray-500">
            Workforce, attendance, leave and payroll overview.
          </p>
        </div>

        <div className="space-x-3">
          <button className="border px-4 py-2 rounded-lg">
            Run Payroll
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Add Employee
          </button>
        </div>
      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Card
          title="Total Employees"
          value="761"
          change="+3.1%"
          icon={<Users />}
        />

        <Card
          title="Attendance"
          value="94.2%"
          change="+1.4%"
          icon={<UserCheck />}
        />

        <Card
          title="Leave Requests"
          value="38"
          change="-12%"
          icon={<CalendarDays />}
        />

        <Card
          title="Payroll Status"
          value="$9.0M"
          change="+2.6%"
          icon={<FileText />}
        />

      </div>

      {/* Charts */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow md:col-span-2">

          <h2 className="text-xl font-semibold">
            Employee Growth
          </h2>

          <p className="text-gray-500 mb-5">
            Headcount over time
          </p>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={employeeGrowth}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                dataKey="emp"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold">
            Department Distribution
          </h2>

          <p className="text-gray-500 mb-5">
            By headcount
          </p>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={departmentData}
                dataKey="value"
                innerRadius={70}
                outerRadius={100}
              >

                {departmentData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}

              </Pie>

            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Attendance + Leave */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow md:col-span-2">

          <h2 className="text-xl font-semibold">
            Attendance Analytics
          </h2>

          <p className="text-gray-500 mb-5">
            Present vs absent by day
          </p>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={attendanceData}>

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="present"
                stackId="a"
                fill="#10b981"
              />

              <Bar
                dataKey="absent"
                stackId="a"
                fill="#f59e0b"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold">
            Leave Analytics
          </h2>

          <div className="space-y-6 mt-8">

            <Progress label="Annual Leave" value="62%" />

            <Progress label="Sick Leave" value="28%" />

            <Progress label="Unpaid Leave" value="11%" />

            <Progress label="Parental" value="6%" />

          </div>

        </div>

      </div>

      {/* Payroll Table */}

      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-semibold mb-5">
          Payroll Overview
        </h2>

        <table className="w-full">

          <thead>

            <tr className="text-left border-b">

              <th className="pb-4">Department</th>

              <th className="pb-4">Headcount</th>

              <th className="pb-4">Gross Payroll</th>

              <th className="pb-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {payroll.map((item, i) => (

              <tr key={i} className="border-b">

                <td className="py-4">{item.dept}</td>

                <td>{item.headcount}</td>

                <td>{item.salary}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm
                    ${
                      item.status === "Processed"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >

                    {item.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}


function Card({ title, value, change, icon }: any) {
  return (

    <div className="bg-white p-6 rounded-2xl shadow">

      <div className="flex justify-between">

        <h3 className="text-gray-500">
          {title}
        </h3>

        {icon}

      </div>

      <h1 className="text-4xl font-bold mt-5">
        {value}
      </h1>

      <p className="text-green-600 mt-4">
        {change} vs last month
      </p>

    </div>

  );
}


function Progress({ label, value }: any) {

  return (

    <div>

      <div className="flex justify-between mb-2">

        <span>{label}</span>

        <span>{value}</span>

      </div>

      <div className="bg-gray-200 h-3 rounded-full">

        <div
          className="bg-blue-600 h-3 rounded-full"
          style={{ width: value }}
        />

      </div>

    </div>

  );

}