import RevenueChart from "@/components/charts/RevenueChart";
import ProfitChart from "@/components/charts/ProfitChart";

export default function ExecutivePage() {

return (

<div className="p-6 bg-slate-100 min-h-screen">

{/* Header */}

<div className="flex justify-between items-center">

<div>

<h1 className="text-4xl font-bold">

Executive Summary

</h1>

<p className="text-slate-500 mt-2">

Company performance, profitability and AI-driven insights.

</p>

</div>

<button className="bg-white px-5 py-3 rounded-xl shadow">

Download Report

</button>

</div>



{/* KPI Cards */}

<div className="grid grid-cols-4 gap-6 mt-8">

<div className="bg-white p-6 rounded-3xl shadow">

<p className="text-slate-500">

Total Revenue

</p>

<h1 className="text-5xl font-bold mt-5">

$61.3M

</h1>

<p className="text-green-500 mt-4">

↑ 14.2% vs last month

</p>

</div>



<div className="bg-white p-6 rounded-3xl shadow">

<p className="text-slate-500">

Total Expenses

</p>

<h1 className="text-5xl font-bold mt-5">

$35.3M

</h1>

<p className="text-green-500 mt-4">

↑ 9.1% vs last month

</p>

</div>



<div className="bg-white p-6 rounded-3xl shadow">

<p className="text-slate-500">

Net Profit

</p>

<h1 className="text-5xl font-bold mt-5">

$26.0M

</h1>

<p className="text-green-500 mt-4">

↑ 18.7% vs last month

</p>

</div>



<div className="bg-white p-6 rounded-3xl shadow">

<p className="text-slate-500">

Business Growth

</p>

<h1 className="text-5xl font-bold mt-5">

22.4%

</h1>

<p className="text-green-500 mt-4">

↑ 3.2% vs last month

</p>

</div>

</div>



{/* Charts */}

<div className="grid grid-cols-2 gap-6 mt-8">

<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold">

Revenue Analytics

</h2>

<p className="text-slate-500 mb-6">

Revenue vs expenses

</p>

<RevenueChart/>

</div>



<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold">

Profit Analytics

</h2>

<p className="text-slate-500 mb-6">

Monthly Net Profit

</p>

<ProfitChart/>

</div>

</div>



{/* AI Insights */}

<div className="grid grid-cols-4 gap-6 mt-8">

<div className="col-span-3 bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold mb-6">

AI Insights

</h2>



<div className="bg-green-50 border-l-4 border-green-500 p-5 rounded-xl mb-4">

<h3 className="font-bold">

Revenue Acceleration

</h3>

<p className="text-slate-500 mt-2">

Q2 revenue is trending 14% above forecast.

</p>

</div>



<div className="bg-yellow-50 border-l-4 border-yellow-500 p-5 rounded-xl mb-4">

<h3 className="font-bold">

Margin Watch

</h3>

<p className="text-slate-500 mt-2">

Cloud infrastructure spending rose 9%.

</p>

</div>



<div className="bg-red-50 border-l-4 border-red-500 p-5 rounded-xl">

<h3 className="font-bold">

Churn Signal

</h3>

<p className="text-slate-500 mt-2">

3 accounts show reduced usage.

</p>

</div>

</div>



{/* Forecast */}

<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold mb-6">

Forecast Summary

</h2>



<div className="bg-slate-50 p-5 rounded-2xl mb-4">

<p className="text-slate-500">

Projected Q3 Revenue

</p>

<h1 className="text-5xl font-bold mt-3">

$14.8M

</h1>

<p className="text-green-500 mt-3">

+19% vs Q2

</p>

</div>



<div className="bg-slate-50 p-5 rounded-2xl mb-4">

<p className="text-slate-500">

Projected Annual Profit

</p>

<h1 className="text-5xl font-bold mt-3">

$58.2M

</h1>

<p className="text-green-500 mt-3">

+12% YoY

</p>

</div>



<div className="bg-slate-50 p-5 rounded-2xl">

<p className="text-slate-500">

Forecast Confidence

</p>

<h1 className="text-5xl font-bold mt-3">

94%

</h1>

<p className="text-slate-500 mt-3">

Model accuracy stable

</p>

</div>

</div>

</div>



{/* Recent Activities */}

<div className="bg-white p-6 rounded-3xl shadow mt-8">

<h2 className="text-3xl font-bold">

Recent Business Activities

</h2>

<div className="mt-6 space-y-5">

<p>🔵 New enterprise contract signed</p>

<p>📊 Quarterly board report published</p>

<p>🤖 AI forecast updated</p>

<p>🏢 New tenant onboarded</p>

</div>

</div>

</div>

);

}