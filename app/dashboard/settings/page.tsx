"use client";

import {
  User,
  Bell,
  Shield,
  Moon,
  Globe,
  Database,
  Save,
} from "lucide-react";

export default function SettingsPage() {

  return (

    <div className="p-6 space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold">

          Settings

        </h1>

        <p className="text-gray-500 mt-2">

          Manage your account, notifications and system preferences.

        </p>

      </div>


      {/* Cards */}

      <div className="grid md:grid-cols-2 gap-6">


        {/* Profile */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex items-center gap-3 mb-6">

            <User className="text-blue-600" />

            <h2 className="text-2xl font-semibold">

              Profile Settings

            </h2>

          </div>


          <div className="space-y-4">

            <input

              type="text"

              defaultValue="Sunkam Rishika"

              className="w-full border rounded-xl p-3"

            />


            <input

              type="email"

              defaultValue="rishika@gmail.com"

              className="w-full border rounded-xl p-3"

            />


            <input

              type="text"

              defaultValue="Administrator"

              className="w-full border rounded-xl p-3"

            />

          </div>

        </div>



        {/* Notifications */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex items-center gap-3 mb-6">

            <Bell className="text-yellow-500" />

            <h2 className="text-2xl font-semibold">

              Notifications

            </h2>

          </div>


          <Toggle

            title="Email Notifications"

            checked={true}

          />



          <Toggle

            title="Push Notifications"

            checked={true}

          />



          <Toggle

            title="SMS Alerts"

            checked={false}

          />

        </div>



        {/* Security */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex items-center gap-3 mb-6">

            <Shield className="text-green-600" />

            <h2 className="text-2xl font-semibold">

              Security

            </h2>

          </div>


          <Toggle

            title="Enable MFA"

            checked={true}

          />



          <Toggle

            title="Biometric Login"

            checked={false}

          />


          <button

            className="

            mt-6

            bg-blue-600

            text-white

            px-5

            py-3

            rounded-xl"

          >

            Change Password

          </button>

        </div>




        {/* Preferences */}

        <div className="bg-white rounded-3xl shadow p-6">

          <div className="flex items-center gap-3 mb-6">

            <Moon className="text-purple-600" />

            <h2 className="text-2xl font-semibold">

              Preferences

            </h2>

          </div>


          <div className="space-y-4">

            <select

              className="w-full border rounded-xl p-3"

            >

              <option>

                Light Theme

              </option>

              <option>

                Dark Theme

              </option>

            </select>



            <select

              className="w-full border rounded-xl p-3"

            >

              <option>

                English

              </option>

              <option>

                Telugu

              </option>

              <option>

                Hindi

              </option>

            </select>

          </div>

        </div>




        {/* Database */}

        <div className="bg-white rounded-3xl shadow p-6 md:col-span-2">

          <div className="flex items-center gap-3 mb-6">

            <Database className="text-cyan-600" />

            <h2 className="text-2xl font-semibold">

              System Information

            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-6">

            <Info

              label="ERP Version"

              value="v3.2.0"

            />


            <Info

              label="Database"

              value="PostgreSQL"

            />


            <Info

              label="Region"

              value="Asia Pacific"

            />

          </div>

        </div>

      </div>



      {/* Save Button */}

      <div className="flex justify-end">

        <button

          className="

          flex

          items-center

          gap-2

          bg-blue-600

          text-white

          px-6

          py-3

          rounded-xl"

        >

          <Save size={18} />

          Save Changes

        </button>

      </div>

    </div>

  );

}



function Toggle({

title,

checked,

}:any){

return(

<div className="flex justify-between items-center py-4 border-b">

<span className="font-medium">

{title}

</span>


<input

type="checkbox"

defaultChecked={checked}

className="w-5 h-5"

/>

</div>

)

}



function Info({

label,

value,

}:any){

return(

<div className="bg-gray-50 rounded-2xl p-5">

<p className="text-gray-500">

{label}

</p>

<h3 className="text-xl font-semibold mt-2">

{value}

</h3>

</div>

)

}