"use client";

import Link from "next/link";

import {

LayoutDashboard,

BarChart3,

Wallet,

Users,

Boxes,

Brain,

FolderKanban,

Shield,

FileText,

Settings,

} from "lucide-react";

const menus = [

{
name: "Super Admin",
icon: LayoutDashboard,
link: "/dashboard/super-admin",
},

{
name: "Executive",
icon: BarChart3,
link: "/dashboard/executive",
},

{
name: "Finance",
icon: Wallet,
link: "/dashboard/finance",
},

{
name: "HR & Payroll",
icon: Users,
link: "/dashboard/hr-payroll",
},

{
name: "Inventory",
icon: Boxes,
link: "/dashboard/inventory",
},

{
name: "AI Analytics",
icon: Brain,
link: "/dashboard/ai-analytics",
},

{
name: "Projects",
icon: FolderKanban,
link: "/dashboard/projects",
},

{
name: "Security",
icon: Shield,
link: "/dashboard/security",
},

{
name: "Reports",
icon: FileText,
link: "/dashboard/reports",
},

{
name: "Settings",
icon: Settings,
link: "/dashboard/settings",
},
];

export default function Sidebar() {

return (

<div className="w-80 bg-slate-950 text-white flex flex-col">

<div className="px-8 py-10 border-b border-slate-800">

<h1 className="text-5xl font-bold">

AI-Powered

</h1>

<h2 className="text-3xl mt-2">

Cloud ERP Suite

</h2>

<p className="text-gray-400 mt-6 leading-8">

Enterprise Intelligent Resource Planning Platform

</p>

</div>

<div className="flex-1 overflow-y-auto py-6">

{menus.map((item) => (

<Link

key={item.name}

href={item.link}

className="flex items-center gap-5 px-8 py-5 hover:bg-blue-600 transition"

>

<item.icon size={30} />

<span className="text-2xl">

{item.name}

</span>

</Link>

))}

</div>

<div className="p-6">

<div className="bg-slate-900 rounded-3xl p-6">

<h3 className="text-3xl font-bold">

Enterprise Plan

</h3>

<p className="text-gray-400 mt-4">

12 / 15 tenant licenses used

</p>

<div className="w-full h-3 bg-gray-700 rounded-full mt-6">

<div className="w-4/5 h-3 bg-blue-500 rounded-full"></div>

</div>

</div>

</div>

</div>

);

}