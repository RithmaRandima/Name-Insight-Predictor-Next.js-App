import axios from "axios";

const predictAge = async (name: string) => {
  const res = await axios.get(`https://api.agify.io/?name=${name}`);
  return res.data.age;
};

const predictGender = async (name: string) => {
  const res = await axios.get(`https://api.genderize.io/?name=${name}`);
  return res.data;
};

const predictCountry = async (name: string) => {
  const res = await axios.get(`https://api.nationalize.io/?name=${name}`);
  return res.data;
};

type PageProps = {
  params: Promise<{
    name: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { name } = await params;

  const [age, gender, country] = await Promise.all([
    predictAge(name),
    predictGender(name),
    predictCountry(name),
  ]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-[350px]">
        <h1 className="text-2xl font-bold text-center mb-4 capitalize">
          {name}
        </h1>

        <div className="space-y-3 text-gray-700">
          <p>
            <span className="font-semibold">Predicted Age:</span>{" "}
            {age ?? "Unknown"}
          </p>

          <p>
            <span className="font-semibold">Gender:</span>{" "}
            {gender.gender ?? "Unknown"}
          </p>

          <p>
            <span className="font-semibold">Probability:</span>{" "}
            {gender.probability
              ? (gender.probability * 100).toFixed(1) + "%"
              : "N/A"}
          </p>

          <div>
            <span className="font-semibold">Likely Countries:</span>
            <ul className="list-disc list-inside mt-1">
              {country.country.length > 0 ? (
                country.country.map((c: any, index: number) => (
                  <li key={index}>
                    {c.country_id} ({(c.probability * 100).toFixed(1)}%)
                  </li>
                ))
              ) : (
                <li>No data</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
