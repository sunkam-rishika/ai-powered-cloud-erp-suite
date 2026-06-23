"use client";

export default function FinancePage() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold">
            Finance Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Revenue, expenses, receivables and transactions.
          </p>
        </div>

        <div className="flex gap-4">

          <button className="border px-5 py-2 rounded-xl">
            Reconcile
          </button>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl">
            New Invoice
          </button>

        </div>

      </div>


      {/* First Row */}

      <div className="grid grid-cols-3 gap-6 mt-8">

        <div className="bg-white rounded-3xl shadow p-7">

          <h3 className="text-gray-500">
            Revenue (YTD)
          </h3>

          <h1 className="text-5xl font-bold mt-5">
            $61.3M
          </h1>

          <p className="text-green-600 mt-5">
            ↑ 14.2% vs last month
          </p>

        </div>


        <div className="bg-white rounded-3xl shadow p-7">

          <h3 className="text-gray-500">
            Expenses (YTD)
          </h3>

          <h1 className="text-5xl font-bold mt-5">
            $35.3M
          </h1>

          <p className="text-green-600 mt-5">
            ↑ 9.1% vs last month
          </p>

        </div>



        <div className="bg-white rounded-3xl shadow p-7">

          <h3 className="text-gray-500">
            Net Profit (YTD)
          </h3>

          <h1 className="text-5xl font-bold mt-5">
            $26.0M
          </h1>

          <p className="text-green-600 mt-5">
            ↑ 18.7% vs last month
          </p>

        </div>

      </div>



      {/* Second Row */}

      <div className="grid grid-cols-4 gap-6 mt-8">


        <div className="bg-white rounded-3xl shadow p-6">

          <h3 className="text-gray-500">
            Outstanding Invoices
          </h3>

          <h1 className="text-4xl font-bold mt-4">
            $248K
          </h1>

          <p className="text-gray-500 mt-2">
            32 invoices
          </p>

        </div>



        <div className="bg-white rounded-3xl shadow p-6">

          <h3 className="text-gray-500">
            Accounts Payable
          </h3>

          <h1 className="text-4xl font-bold mt-4">
            $186K
          </h1>

          <p className="text-gray-500 mt-2">
            Due in 30 days
          </p>

        </div>




        <div className="bg-white rounded-3xl shadow p-6">

          <h3 className="text-gray-500">
            Accounts Receivable
          </h3>

          <h1 className="text-4xl font-bold mt-4">
            $412K
          </h1>

          <p className="text-gray-500 mt-2">
            48 accounts
          </p>

        </div>




        <div className="bg-white rounded-3xl shadow p-6">

          <h3 className="text-gray-500">
            Tax Reserves
          </h3>

          <h1 className="text-4xl font-bold mt-4">
            $94K
          </h1>

          <p className="text-gray-500 mt-2">
            Q2 estimate
          </p>

        </div>

      </div>




      {/* Charts */}

      <div className="grid grid-cols-2 gap-6 mt-8">

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold">
            Revenue vs Expense
          </h2>

          <p className="text-gray-500 mt-2">
            Comparison by month ($K)
          </p>

          <div className="h-72 flex items-end gap-6 mt-10">

            <div className="w-12 h-32 bg-blue-600 rounded-t-xl"></div>
            <div className="w-12 h-40 bg-blue-600 rounded-t-xl"></div>
            <div className="w-12 h-48 bg-blue-600 rounded-t-xl"></div>
            <div className="w-12 h-44 bg-blue-600 rounded-t-xl"></div>
            <div className="w-12 h-56 bg-blue-600 rounded-t-xl"></div>
            <div className="w-12 h-64 bg-blue-600 rounded-t-xl"></div>

          </div>

        </div>




        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold">
            Monthly Profit
          </h2>

          <p className="text-gray-500 mt-2">
            Net profit trend ($K)
          </p>


          <div className="h-72 flex items-end gap-6 mt-10">

            <div className="w-12 h-24 bg-green-600 rounded-t-xl"></div>
            <div className="w-12 h-32 bg-green-600 rounded-t-xl"></div>
            <div className="w-12 h-40 bg-green-600 rounded-t-xl"></div>
            <div className="w-12 h-36 bg-green-600 rounded-t-xl"></div>
            <div className="w-12 h-52 bg-green-600 rounded-t-xl"></div>
            <div className="w-12 h-60 bg-green-600 rounded-t-xl"></div>

          </div>

        </div>

      </div>




      {/* Transactions */}

      <div className="bg-white rounded-3xl shadow p-8 mt-8">

        <h2 className="text-3xl font-bold">
          Financial Transactions
        </h2>


        <table className="w-full mt-8">

          <thead>

            <tr className="text-left border-b">

              <th className="pb-4">Reference</th>
              <th>Party</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
              <th>Amount</th>

            </tr>

          </thead>


          <tbody>

            <tr className="border-b h-16">

              <td>INV-4821</td>
              <td>Acme Corporation</td>
              <td>Income</td>
              <td className="text-green-600">Paid</td>
              <td>Jun 08</td>
              <td className="text-green-600">+$48,000</td>

            </tr>



            <tr className="border-b h-16">

              <td>BILL-2210</td>
              <td>AWS Cloud Services</td>
              <td>Expense</td>
              <td className="text-green-600">Paid</td>
              <td>Jun 07</td>
              <td className="text-red-600">-$12,400</td>

            </tr>


          </tbody>

        </table>

      </div>

    </div>
  );
}