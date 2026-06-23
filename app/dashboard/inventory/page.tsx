"use client";

import {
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
  ResponsiveContainer,
} from "recharts";

import {
  Package,
  AlertTriangle,
  Warehouse,
  Truck,
} from "lucide-react";

const stockMovement = [
  { month: "Jan", inbound: 4200, outbound: 3800 },
  { month: "Feb", inbound: 3900, outbound: 4100 },
  { month: "Mar", inbound: 4600, outbound: 4300 },
  { month: "Apr", inbound: 5100, outbound: 4700 },
  { month: "May", inbound: 4800, outbound: 4900 },
  { month: "Jun", inbound: 5300, outbound: 4800 },
];

const categoryMix = [
  { name: "Electronics", value: 35 },
  { name: "Hardware", value: 25 },
  { name: "Components", value: 20 },
  { name: "Accessories", value: 15 },
];

const COLORS = [
  "#2563eb",
  "#14b8a6",
  "#16a34a",
  "#f59e0b",
];

const vendors = [
  { name: "TechSupply Co", rate: 95 },
  { name: "GlobalParts", rate: 88 },
  { name: "MegaLogistics", rate: 91 },
  { name: "PrimeWholesale", rate: 82 },
  { name: "SwiftDistro", rate: 85 },
];

const items = [

  {
    sku: "SKU-2041",
    product: "Wireless Sensor Module",
    category: "Electronics",
    stock: 18,
    warehouse: "WH-B",
    status: "Low",
  },

  {
    sku: "SKU-7782",
    product: "Steel Mounting Bracket",
    category: "Hardware",
    stock: 1240,
    warehouse: "WH-A",
    status: "In Stock",
  },

  {
    sku: "SKU-1187",
    product: "Industrial Connector",
    category: "Components",
    stock: 9,
    warehouse: "WH-C",
    status: "Critical",
  },

  {
    sku: "SKU-5530",
    product: "USB-C Cable 2m",
    category: "Accessories",
    stock: 860,
    warehouse: "WH-A",
    status: "In Stock",
  },

  {
    sku: "SKU-3320",
    product: "Lithium Battery Pack",
    category: "Electronics",
    stock: 24,
    warehouse: "WH-B",
    status: "Low",
  },

];

export default function InventoryDashboard() {

  return (

    <div className="p-6 space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Inventory & Supply Chain
        </h1>

        <p className="text-gray-500 mt-2">
          Stock levels, vendor performance and reorder intelligence.
        </p>

      </div>

      {/* KPI Cards */}

      <div className="grid md:grid-cols-4 gap-6">

        <Card
          title="Total SKUs"
          value="12,847"
          change="+3.2%"
          icon={<Package />}
        />

        <Card
          title="Low Stock Alerts"
          value="36"
          change="-12.5%"
          icon={<AlertTriangle />}
        />

        <Card
          title="Warehouse Capacity"
          value="78%"
          change="+4.1%"
          icon={<Warehouse />}
        />

        <Card
          title="Avg. Vendor On-Time"
          value="87.6%"
          change="+1.8%"
          icon={<Truck />}
        />

      </div>

      {/* Charts */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow md:col-span-2">

          <h2 className="text-2xl font-semibold">
            Stock Movement
          </h2>

          <p className="text-gray-500 mb-6">
            Monthly inbound vs outbound units
          </p>

          <ResponsiveContainer width="100%" height={320}>

            <LineChart data={stockMovement}>

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="inbound"
                stroke="#2563eb"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="outbound"
                stroke="#f59e0b"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-semibold">
            Category Mix
          </h2>

          <p className="text-gray-500 mb-5">
            Inventory value by category
          </p>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={categoryMix}
                dataKey="value"
                innerRadius={70}
                outerRadius={100}
              >

                {categoryMix.map((_, i) => (

                  <Cell
                    key={i}
                    fill={COLORS[i]}
                  />

                ))}

              </Pie>

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Table + Vendor */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow md:col-span-2">

          <h2 className="text-2xl font-semibold">
            Inventory Items
          </h2>

          <p className="text-gray-500 mb-6">
            Live stock across warehouses
          </p>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">SKU</th>

                <th className="text-left">Product</th>

                <th className="text-left">Category</th>

                <th className="text-left">Stock</th>

                <th className="text-left">Warehouse</th>

                <th className="text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {items.map((item, i) => (

                <tr key={i} className="border-b">

                  <td className="py-4">
                    {item.sku}
                  </td>

                  <td>{item.product}</td>

                  <td>{item.category}</td>

                  <td>{item.stock}</td>

                  <td>{item.warehouse}</td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-sm

                      ${
                        item.status === "In Stock"
                          ? "bg-green-100 text-green-700"

                        : item.status === "Critical"

                        ? "bg-red-100 text-red-700"

                        : "bg-yellow-100 text-yellow-700"
                      }
                      
                      `}
                    >

                      {item.status}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Vendor */}

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-semibold">
            Vendor Performance
          </h2>

          <p className="text-gray-500 mb-6">
            On-time delivery rate
          </p>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart
              layout="vertical"
              data={vendors}
            >

              <XAxis type="number" hide />

              <YAxis
                type="category"
                dataKey="name"
              />

              <Tooltip />

              <Bar
                dataKey="rate"
                fill="#14b8a6"
                radius={[8, 8, 8, 8]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Reorder Alerts */}

      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex items-center gap-2 mb-6">

          <AlertTriangle className="text-yellow-500" />

          <h2 className="text-2xl font-semibold">

            Reorder Alerts

          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <AlertCard
            sku="SKU-2041"
            product="Wireless Sensor Module"
            vendor="TechSupply Co"
            stock="18 in stock"
            reorder="reorder at 50"
          />

          <AlertCard
            sku="SKU-1187"
            product="Industrial Connector"
            vendor="GlobalParts"
            stock="9 in stock"
            reorder="reorder at 40"
          />

          <AlertCard
            sku="SKU-3320"
            product="Lithium Battery Pack"
            vendor="PrimeWholesale"
            stock="24 in stock"
            reorder="reorder at 60"
          />

        </div>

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

        {change}

      </p>

    </div>

  );

}


function AlertCard({
  sku,
  product,
  vendor,
  stock,
  reorder,
}: any) {

  return (

    <div className="border rounded-2xl p-5">

      <div className="flex justify-between">

        <p className="text-gray-500">

          {sku}

        </p>

        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">

          Low

        </span>

      </div>

      <h3 className="font-semibold text-xl mt-3">

        {product}

      </h3>

      <p className="text-gray-500 mt-2">

        {vendor}

      </p>

      <div className="flex justify-between mt-5">

        <p className="text-red-500">

          {stock}

        </p>

        <p className="text-gray-500">

          {reorder}

        </p>

      </div>

    </div>

  );

}