type Props = {

  title: string;

  value: string;

  growth: string;

};

export default function StatCard({

  title,

  value,

  growth,

}: Props) {

  return (

    <div className="bg-white p-8 rounded-3xl shadow">

      <h3 className="text-gray-500 text-xl">

        {title}

      </h3>

      <h1 className="text-5xl font-bold mt-6">

        {value}

      </h1>

      <p className="text-green-600 mt-5 font-medium">

        ↑ {growth} vs last month

      </p>

    </div>

  );

}