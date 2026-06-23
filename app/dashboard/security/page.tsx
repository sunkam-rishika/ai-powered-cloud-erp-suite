"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  ShieldCheck,
  ShieldAlert,
  Activity,
  KeyRound,
  Shield,
} from "lucide-react";


const accessData = [

{day:"Mon",login:4200,failed:22},

{day:"Tue",login:4500,failed:28},

{day:"Wed",login:4380,failed:51},

{day:"Thu",login:4600,failed:18},

{day:"Fri",login:4200,failed:40},

{day:"Sat",login:3000,failed:12},

{day:"Sun",login:2700,failed:8},

];


const threatData=[

{day:"Mon",value:4},

{day:"Tue",value:6},

{day:"Wed",value:3},

{day:"Thu",value:8},

{day:"Fri",value:5},

{day:"Sat",value:2},

{day:"Sun",value:1},

];


const incidents=[

{
id:"INC-512",

severity:"Critical",

title:"Brute force attempt",

time:"12 min ago",

status:"Investigating",

},

{
id:"INC-509",

severity:"High",

title:"Suspicious API usage",

time:"2 hr ago",

status:"Contained",

},

{
id:"INC-505",

severity:"Medium",

title:"Expired certificate",

time:"1 day ago",

status:"Resolved",

},

{
id:"INC-501",

severity:"High",

title:"Unusual data export",

time:"2 days ago",

status:"Resolved",

},

];


const audit=[

{
user:"s.patel",

action:"Updated role permissions",

resource:"IAM / Roles",

time:"08:42",

},

{
user:"alex.morgan",

action:"Exported finance report",

resource:"Reports",

time:"08:30",

},

{
user:"system",

action:"Automated key rotation",

resource:"Secrets",

time:"07:00",

},

{
user:"r.osei",

action:"Deleted stale tenant",

resource:"Tenants",

time:"06:14",

},

];


export default function SecurityDashboard(){

return(

<div className="p-6 space-y-7">

<div>

<h1 className="text-4xl font-bold">

Security Center

</h1>

<p className="text-gray-500 mt-2">

Threat monitoring, access control,

incident response and audit trails.

</p>

</div>



{/* KPI */}


<div className="grid md:grid-cols-4 gap-6">

<KPI

title="Security Score"

value="A+"

change="+1.2%"

icon={<ShieldCheck/>}

/>

<KPI

title="Active Incidents"

value="2"

change="-50%"

icon={<ShieldAlert/>}

/>

<KPI

title="Threats Blocked"

value="29"

change="+8.4%"

icon={<Activity/>}

/>

<KPI

title="MFA Adoption"

value="98.4%"

change="+2.6%"

icon={<KeyRound/>}

/>

</div>



{/* Charts */}


<div className="grid md:grid-cols-3 gap-6">


<div className="bg-white p-6 rounded-3xl shadow md:col-span-2">

<h2 className="text-2xl font-semibold">

Access Activity

</h2>

<p className="text-gray-500 mb-5">

Daily logins and failed attempts

</p>


<ResponsiveContainer

width="100%"

height={300}

>

<BarChart data={accessData}>

<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>

<Bar

dataKey="login"

fill="#2563eb"

radius={[5,5,0,0]}

/>

<Bar

dataKey="failed"

fill="#f59e0b"

radius={[5,5,0,0]}

/>

</BarChart>

</ResponsiveContainer>

</div>




<div className="bg-white p-6 rounded-3xl shadow">

<h2 className="text-2xl font-semibold">

Threats Blocked

</h2>

<p className="text-gray-500 mb-5">

Daily blocked threat events

</p>


<ResponsiveContainer

width="100%"

height={300}

>

<LineChart data={threatData}>

<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>

<Line

type="monotone"

dataKey="value"

stroke="#14b8a6"

strokeWidth={3}

/>

</LineChart>

</ResponsiveContainer>

</div>

</div>




{/* Incident + Audit */}


<div className="grid md:grid-cols-2 gap-6">


<div className="bg-white rounded-3xl shadow p-6">

<div className="flex items-center gap-2 mb-5">

<Shield className="text-red-500"/>

<h2 className="text-2xl font-semibold">

Active Incidents

</h2>

</div>


{

incidents.map((item,index)=>(

<div

key={index}

className="border rounded-2xl p-5 mb-4"

>

<div className="flex justify-between">

<div className="flex gap-3">

<p className="text-gray-500">

{item.id}

</p>

<Badge text={item.severity}/>

</div>


<Badge text={item.status}/>

</div>


<h3 className="text-xl font-semibold mt-4">

{item.title}

</h3>

<p className="text-gray-500 mt-2">

{item.time}

</p>

</div>

))

}

</div>




<div className="bg-white rounded-3xl shadow p-6">

<h2 className="text-2xl font-semibold mb-6">

Audit Trail

</h2>


<table className="w-full">

<thead>

<tr className="border-b">

<th className="text-left py-4">

User

</th>

<th className="text-left">

Action

</th>

<th className="text-left">

Resource

</th>

<th className="text-left">

Time

</th>

</tr>

</thead>


<tbody>

{

audit.map((item,index)=>(

<tr

key={index}

className="border-b"

>

<td className="py-5">

{item.user}

</td>

<td>

{item.action}

</td>

<td>

{item.resource}

</td>

<td>

{item.time}

</td>

</tr>

))

}

</tbody>

</table>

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


<h1 className="text-5xl font-bold mt-6">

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

<span

className="px-3 py-1 rounded-full text-sm bg-gray-100"

>

{text}

</span>

)

}