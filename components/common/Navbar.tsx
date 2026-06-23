import { Search, Bell, Moon } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b px-8 py-5 flex justify-between items-center">

      <h1 className="text-3xl font-bold">

        Executive Dashboard

      </h1>

      <div className="flex items-center gap-8">

        <div className="flex items-center border rounded-2xl px-4 py-3 w-96">

          <Search size={20} />

          <input
            type="text"
            placeholder="Search modules..."
            className="ml-3 outline-none w-full"
          />

        </div>

        <Moon size={28} />

        <div className="relative">

          <Bell size={28} />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">

            3

          </span>

        </div>

        <div className="flex items-center gap-4">

          <div className="bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold">

            SR

          </div>

          <div>

            <h3 className="font-bold text-2xl">

              Sunkam Rishika

            </h3>

            <p className="text-gray-500">

              Admin

            </p>

          </div>

        </div>

      </div>

    </header>
  );
}