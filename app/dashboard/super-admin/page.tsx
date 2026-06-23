export default function SuperAdminPage() {
  return (
    <div className="p-6 bg-slate-100 min-h-screen">

      {/* Heading */}

      <h1 className="text-4xl font-bold">
        Super Admin Overview
      </h1>

      <p className="text-gray-500 mt-2">
        Platform-wide health, tenants and system activity.
      </p>

      {/* Top Stats */}

      <div className="grid grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-2xl p-5 shadow">
          <p className="text-gray-500">Online Users</p>

          <h1 className="text-3xl font-bold mt-3">
            3,421
          </h1>
        </div>


        <div className="bg-white rounded-2xl p-5 shadow">

          <p className="text-gray-500">
            Active Sessions
          </p>

          <h1 className="text-3xl font-bold mt-3">
            1,240
          </h1>

        </div>



        <div className="bg-white rounded-2xl p-5 shadow">

          <p className="text-gray-500">
            Server Status
          </p>

          <h1 className="text-3xl font-bold text-green-500 mt-3">
            Healthy
          </h1>

        </div>



        <div className="bg-white rounded-2xl p-5 shadow">

          <p className="text-gray-500">
            Storage Used
          </p>

          <h1 className="text-3xl font-bold mt-3">
            78%
          </h1>

        </div>

      </div>


      {/* KPI Cards */}

      <div className="grid grid-cols-4 gap-6 mt-8">


        <div className="bg-white rounded-3xl p-6 shadow border">

          <div className="flex justify-between">

            <p className="text-slate-500">

              Total Users

            </p>

            <div className="bg-blue-100 p-3 rounded-xl">

              👥

            </div>

          </div>

          <h1 className="text-5xl font-bold mt-8">

            48,210

          </h1>

          <p className="text-green-500 mt-5">

            ↑ 6.4% vs last month

          </p>

        </div>



        <div className="bg-white rounded-3xl p-6 shadow border">

          <div className="flex justify-between">

            <p className="text-slate-500">

              Active Tenants

            </p>

            <div className="bg-green-100 p-3 rounded-xl">

              🏢

            </div>

          </div>

          <h1 className="text-5xl font-bold mt-8">

            312

          </h1>

          <p className="text-green-500 mt-5">

            ↑ 12.6% vs last month

          </p>

        </div>





        <div className="bg-white rounded-3xl p-6 shadow border">

          <div className="flex justify-between">

            <p className="text-slate-500">

              Monthly Revenue

            </p>

            <div className="bg-green-100 p-3 rounded-xl">

              💰

            </div>

          </div>

          <h1 className="text-5xl font-bold mt-8">

            $1.92M

          </h1>

          <p className="text-green-500 mt-5">

            ↑ 8.1% vs last month

          </p>

        </div>





        <div className="bg-white rounded-3xl p-6 shadow border">

          <div className="flex justify-between">

            <p className="text-slate-500">

              API Health

            </p>

            <div className="bg-yellow-100 p-3 rounded-xl">

              ⚡

            </div>

          </div>

          <h1 className="text-5xl font-bold mt-8">

            99.8%

          </h1>

          <p className="text-red-500 mt-5">

            ↓ 0.2% vs last month

          </p>

        </div>

      </div>


      {/* API Health Table */}

      <div className="bg-white rounded-3xl shadow p-6 mt-10">

        <h1 className="text-3xl font-bold mb-6">

          API Health Status

        </h1>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left py-4">

                Service

              </th>

              <th className="text-left">

                Status

              </th>

              <th className="text-left">

                Uptime

              </th>

              <th className="text-left">

                Latency

              </th>

            </tr>

          </thead>


          <tbody>

            <tr className="border-b">

              <td className="py-4">

                Authentication API

              </td>

              <td>

                🟢 Operational

              </td>

              <td>

                99.99%

              </td>

              <td>

                42ms

              </td>

            </tr>



            <tr className="border-b">

              <td className="py-4">

                Analytics Engine

              </td>

              <td>

                🟡 Degraded

              </td>

              <td>

                99.21%

              </td>

              <td>

                310ms

              </td>

            </tr>



            <tr>

              <td className="py-4">

                Storage Cluster

              </td>

              <td>

                🟢 Operational

              </td>

              <td>

                99.98%

              </td>

              <td>

                24ms

              </td>

            </tr>

          </tbody>

        </table>

      </div>


      {/* Server Monitoring */}

      <div className="bg-white rounded-3xl shadow p-6 mt-10">

        <h1 className="text-3xl font-bold">

          Server Monitoring

        </h1>


        <div className="mt-8">

          <p className="mb-2">

            CPU 62%

          </p>

          <div className="w-full bg-gray-200 rounded-full h-3">

            <div
              className="bg-blue-600 h-3 rounded-full"
              style={{ width: "62%" }}
            />

          </div>

        </div>



        <div className="mt-8">

          <p className="mb-2">

            Memory 71%

          </p>

          <div className="w-full bg-gray-200 rounded-full h-3">

            <div
              className="bg-green-600 h-3 rounded-full"
              style={{ width: "71%" }}
            />

          </div>

        </div>




        <div className="mt-8">

          <p className="mb-2">

            Disk 48%

          </p>

          <div className="w-full bg-gray-200 rounded-full h-3">

            <div
              className="bg-yellow-500 h-3 rounded-full"
              style={{ width: "48%" }}
            />

          </div>

        </div>

      </div>



      {/* Security Logs */}

      <div className="bg-white rounded-3xl shadow p-6 mt-10">

        <h1 className="text-3xl font-bold mb-6">

          Security Logs

        </h1>

        <div className="space-y-5">


          <div className="flex justify-between">

            <p>

              Admin Login

            </p>

            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">

              INFO

            </span>

          </div>



          <div className="flex justify-between">

            <p>

              Failed Login x3

            </p>

            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full">

              CRITICAL

            </span>

          </div>



          <div className="flex justify-between">

            <p>

              Role Updated

            </p>

            <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full">

              WARNING

            </span>

          </div>

        </div>

      </div>



      {/* AI Insights */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 mt-10">

        <h1 className="text-4xl font-bold">

          AI Insights

        </h1>


        <ul className="mt-8 space-y-5 text-xl">

          <li>

            • Revenue expected to increase 15%

          </li>

          <li>

            • Inventory shortage predicted next month

          </li>

          <li>

            • Customer satisfaction improved by 9%

          </li>

          <li>

            • Risk Level : LOW

          </li>

        </ul>

      </div>

    </div>
  );
}