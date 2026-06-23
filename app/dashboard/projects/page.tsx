"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  FolderKanban,
  CheckCircle2,
  Clock3,
  AlertTriangle,
} from "lucide-react";

const portfolio = [
  { name: "On Track", value: 18 },
  { name: "At Risk", value: 6 },
  { name: "Delayed", value: 3 },
  { name: "Completed", value: 41 },
];

const COLORS = [
  "#2563eb",
  "#f59e0b",
  "#ef4444",
  "#22c55e",
];

const milestones = [

{
title:"Platform v3 Launch",
progress:82,
},

{
title:"Mobile App Redesign",
progress:64,
},

{
title:"Data Warehouse Migration",
progress:45,
},

{
title:"SOC 2 Compliance",
progress:91,
},

];

const timeline = [

{
task:"Discovery & Research",
team:"Product",
width:"20%",
margin:"0%",
color:"bg-blue-600",
label:"2mo"
},

{
task:"UX & Design",
team:"Design",
width:"30%",
margin:"10%",
color:"bg-cyan-500",
label:"3mo"
},

{
task:"Backend Development",
team:"Engineering",
width:"40%",
margin:"28%",
color:"bg-green-600",
label:"5mo"
},

{
task:"Frontend Development",
team:"Engineering",
width:"35%",
margin:"36%",
color:"bg-blue-700",
label:"4mo"
},

{
task:"QA & Testing",
team:"QA",
width:"25%",
margin:"62%",
color:"bg-orange-500",
label:"3mo"
},

{
task:"Launch & Rollout",
team:"Ops",
width:"16%",
margin:"78%",
color:"bg-purple-500",
label:"2mo"
},

];


const tasks = [

{
id:"T-101",
task:"Finalize API contract",
project:"Platform v3",
assignee:"S. Patel",
priority:"High",
status:"In Progress",
due:"Jun 14",
},

{
id:"T-102",
task:"Design onboarding flow",
project:"Mobile Redesign",
assignee:"J. Kim",
priority:"Medium",
status:"In Progress",
due:"Jun 18",
},

{
id:"T-103",
task:"Migrate analytics tables",
project:"DW Migration",
assignee:"R. Osei",
priority:"High",
status:"Blocked",
due:"Jun 12",
},

{
id:"T-104",
task:"Security audit review",
project:"SOC 2",
assignee:"M. Lopez",
priority:"Critical",
status:"Review",
due:"Jun 10",
},

{
id:"T-105",
task:"Write release notes",
project:"Platform v3",
assignee:"A. Morgan",
priority:"Low",
status:"To Do",
due:"Jun 20",
},

];

export default function ProjectsDashboard(){

return(

<div className="p-6 space-y-7">

<div>

<h1 className="text-4xl font-bold">

Project Management

</h1>

<p className="text-gray-500 mt-2">

Portfolio health, timelines and task tracking.

</p>

</div>


{/* KPI */}

<div className="grid md:grid-cols-4 gap-6">

<KPI

title="Active Projects"

value="68"

change="+6.3%"

icon={<FolderKanban/>}

/>

<KPI

title="Completed"

value="41"

change="+14.2%"

icon={<CheckCircle2/>}

/>

<KPI

title="On-Time Delivery"

value="88%"

change="+3.4%"

icon={<Clock3/>}

/>

<KPI

title="At Risk"

value="9"

change="-2.1%"

icon={<AlertTriangle/>}

/>

</div>



{/* Portfolio */}


<div className="grid md:grid-cols-3 gap-6">


<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-2xl font-semibold">

Portfolio Status

</h2>

<p className="text-gray-500">

Distribution of project states

</p>

<ResponsiveContainer width="100%" height={300}>

<PieChart>

<Pie

data={portfolio}

dataKey="value"

innerRadius={70}

outerRadius={110}

>

{

portfolio.map((entry,index)=>(

<Cell

key={index}

fill={COLORS[index]}

/>

))

}

</Pie>

</PieChart>

</ResponsiveContainer>

<div className="grid grid-cols-2 gap-3">

{

portfolio.map((item,index)=>(

<p key={index}>

{item.name}

({item.value})

</p>

))

}

</div>

</div>



<div className="bg-white p-6 rounded-3xl shadow md:col-span-2">

<h2 className="text-2xl font-semibold mb-8">

Key Milestones

</h2>


{

milestones.map((item,index)=>(

<div

key={index}

className="mb-8"

>

<div className="flex justify-between mb-2">

<span>

{item.title}

</span>

<span>

{item.progress}%

</span>

</div>

<div className="bg-gray-200 h-2 rounded-full">

<div

className="bg-blue-600 h-2 rounded-full"

style={{

width:`${item.progress}%`

}}

></div>

</div>

</div>

))

}

</div>

</div>



{/* Timeline */}


<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold">

Project Timeline

</h2>

<p className="text-gray-500 mb-8">

Gantt schedule across delivery roadmap

</p>

<div className="space-y-7">

{

timeline.map((item,index)=>(

<div

key={index}

className="grid grid-cols-12 items-center"

>

<div className="col-span-2">

<h3 className="font-semibold">

{item.task}

</h3>

<p className="text-gray-500">

{item.team}

</p>

</div>


<div className="col-span-10">

<div

className={`${item.color}

text-white

rounded-xl

px-4

py-2

font-semibold`}

style={{

width:item.width,

marginLeft:item.margin,

}}

>

{item.label}

</div>

</div>

</div>

))

}

</div>

</div>



{/* Task Board */}


<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-3xl font-bold">

Task Board

</h2>

<p className="text-gray-500 mb-8">

Latest active tasks across projects

</p>


<table className="w-full">

<thead>

<tr className="border-b">

<th className="py-4 text-left">

ID

</th>

<th className="text-left">

Task

</th>

<th className="text-left">

Project

</th>

<th className="text-left">

Assignee

</th>

<th className="text-left">

Priority

</th>

<th className="text-left">

Status

</th>

<th className="text-left">

Due

</th>

</tr>

</thead>


<tbody>

{

tasks.map((task,index)=>(

<tr

key={index}

className="border-b"

>

<td className="py-5">

{task.id}

</td>

<td>

{task.task}

</td>

<td>

{task.project}

</td>

<td>

{task.assignee}

</td>

<td>

<Badge text={task.priority}/>

</td>

<td>

<Badge text={task.status}/>

</td>

<td>

{task.due}

</td>

</tr>

))

}

</tbody>

</table>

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

<h1 className="text-5xl font-bold mt-5">

{value}

</h1>

<p className="text-green-600 mt-4">

{change}

</p>

</div>

)

}



function Badge({

text,

}:any){

return(

<span className="px-3 py-1 rounded-full bg-gray-100">

{text}

</span>

)

}