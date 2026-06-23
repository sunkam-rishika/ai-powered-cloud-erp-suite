"use client";

import {
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Brain,
  TrendingUp,
  Target,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const salesData = [
  { month: "Jul", actual: 12200, ai: 12500 },
  { month: "Aug", actual: 13100, ai: 13400 },
  { month: "Sep", actual: 13700, ai: 14000 },
  { month: "Oct", actual: 14500, ai: 14800 },
  { month: "Nov", actual: 15200, ai: 15700 },
  { month: "Dec", actual: 16200, ai: 16800 },
];

const radarData = [
  { subject: "Supply", A: 75 },
  { subject: "Demand", A: 92 },
  { subject: "Credit", A: 65 },
  { subject: "Liquidity", A: 84 },
  { subject: "Market", A: 60 },
  { subject: "Ops", A: 82 },
];

const demandData = [
  { week: "W1", demand: 820, capacity: 900 },
  { week: "W2", demand: 910, capacity: 900 },
  { week: "W3", demand: 870, capacity: 950 },
  { week: "W4", demand: 1010, capacity: 1000 },
  { week: "W5", demand: 980, capacity: 1040 },
  { week: "W6", demand: 1120, capacity: 1100 },
];

export default function AIAnalytics() {

return (

<div className="p-6 space-y-6">

<div className="flex justify-between">

<div>

<h1 className="text-4xl font-bold">
AI Analytics & Forecasting
</h1>

<p className="text-gray-500 mt-2">
Predictive models, demand planning and business recommendations.
</p>

</div>

<div>

<span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">

✨ Model v3.2 - Live

</span>

</div>

</div>


{/* KPI */}

<div className="grid md:grid-cols-4 gap-6">

<KPI
title="Forecast Accuracy"
value="94.2%"
change="+2.1%"
icon={<Target size={24}/>}
/>

<KPI
title="Predicted Q4 Revenue"
value="$16.8M"
change="+11.4%"
icon={<TrendingUp size={24}/>}
/>

<KPI
title="Models Deployed"
value="12"
change="+20%"
icon={<Brain size={24}/>}
/>

<KPI
title="Insights Generated"
value="1,284"
change="+8.7%"
icon={<Lightbulb size={24}/>}
/>

</div>


{/* Charts */}

<div className="grid md:grid-cols-3 gap-6">


<div className="bg-white rounded-3xl shadow p-6 md:col-span-2">

<h2 className="text-2xl font-semibold">

Sales Prediction

</h2>

<p className="text-gray-500 mb-6">

Actual vs AI Predicted Revenue

</p>


<ResponsiveContainer width="100%" height={320}>

<LineChart data={salesData}>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line

dataKey="actual"

stroke="#2563eb"

strokeWidth={3}

/>

<Line

dataKey="ai"

stroke="#06b6d4"

strokeDasharray="5 5"

strokeWidth={3}

/>

</LineChart>

</ResponsiveContainer>

</div>



<div className="bg-white rounded-3xl shadow p-6">

<h2 className="text-2xl font-semibold">

Risk Radar

</h2>

<p className="text-gray-500 mb-6">

Multi-factor Risk Assessment

</p>


<ResponsiveContainer width="100%" height={320}>

<RadarChart data={radarData}>

<PolarGrid/>

<PolarAngleAxis dataKey="subject"/>

<Radar

dataKey="A"

fill="#14b8a6"

fillOpacity={0.5}

stroke="#14b8a6"

/>

</RadarChart>

</ResponsiveContainer>

</div>


</div>


{/* Demand Forecast */}


<div className="grid md:grid-cols-3 gap-6">

<div className="bg-white rounded-3xl shadow p-6 md:col-span-2">

<h2 className="text-2xl font-semibold">

Demand Forecast

</h2>

<p className="text-gray-500 mb-6">

Predicted Demand vs Capacity

</p>

<ResponsiveContainer width="100%" height={320}>

<AreaChart data={demandData}>

<XAxis dataKey="week"/>

<YAxis/>

<Tooltip/>

<Area

dataKey="demand"

stroke="#2563eb"

fill="#bfdbfe"

/>

<Line

dataKey="capacity"

stroke="#f59e0b"

strokeDasharray="5 5"

/>

</AreaChart>

</ResponsiveContainer>

</div>



<div className="bg-white rounded-3xl shadow p-6">

<div className="flex gap-2 items-center mb-5">

<Sparkles className="text-blue-600"/>

<h2 className="text-2xl font-semibold">

AI Recommendations

</h2>

</div>


<Recommendation

title="Increase Q4 Production"

desc="Predicted demand exceeds capacity by 11% in November."

level="High"

/>


<Recommendation

title="Optimize Ad Spend"

desc="Reallocate 18% budget to APAC for higher ROAS."

level="Medium"

/>


<Recommendation

title="Reduce Safety Stock"

desc="Accessories category overstocked by 22%."

level="Low"

/>


</div>

</div>

</div>

)

}



function KPI({

title,

value,

change,

icon,

}:any){

return(

<div className="bg-white rounded-3xl shadow p-6">

<div className="flex justify-between">

<h3 className="text-gray-500">

{title}

</h3>

<div className="bg-blue-50 p-3 rounded-xl">

{icon}

</div>

</div>


<h1 className="text-4xl font-bold mt-6">

{value}

</h1>

<p className="text-green-600 mt-4">

↗ {change}

</p>

</div>

)

}



function Recommendation({

title,

desc,

level,

}:any){

return(

<div className="border rounded-2xl p-5 mb-4">

<div className="flex justify-between">

<h3 className="font-semibold">

{title}

</h3>

<span className={

`px-3 py-1 rounded-full text-sm

${

level==="High"

?

"bg-red-100 text-red-600"

:

level==="Medium"

?

"bg-yellow-100 text-yellow-700"

:

"bg-gray-100 text-gray-600"

}

`

}>

{level}

</span>

</div>

<p className="text-gray-500 mt-3">

{desc}

</p>

</div>

)

}