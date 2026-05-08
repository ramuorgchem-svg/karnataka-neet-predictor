"use client";

import { useState } from "react";

export default function Home() {
  const colleges = [
    {
      name: "Bangalore Medical College",
      safe: 690,
      moderate: 680,
      risky: 670,
    },
    {
      name: "Mysore Medical College",
      safe: 670,
      moderate: 660,
      risky: 650,
    },
    {
      name: "Mandya Institute of Medical Sciences",
      safe: 645,
      moderate: 635,
      risky: 625,
    },
    {
      name: "Hassan Institute of Medical Sciences",
      safe: 635,
      moderate: 625,
      risky: 615,
    },
    {
      name: "Bidar Institute of Medical Sciences",
      safe: 610,
      moderate: 600,
      risky: 590,
    },
  ];

  const [marks, setMarks] = useState(650);

  const getChance = (college: any) => {
    if (marks >= college.safe) return "Safe";
    if (marks >= college.moderate) return "Moderate";
    return "Risky";
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-6">
        <h1 className="text-4xl font-bold text-center mb-6">
          Karnataka NEET MBBS Predictor
        </h1>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Enter Expected NEET Marks
          </label>

          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(Number(e.target.value))}
            className="w-full border p-3 rounded-xl"
          />
        </div>

        <div className="grid gap-4">
          {colleges.map((college, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-4 shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">{college.name}</h2>
                </div>

                <div>
                  {getChance(college) === "Safe" && (
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full">
                      Safe
                    </span>
                  )}

                  {getChance(college) === "Moderate" && (
                    <span className="bg-yellow-500 text-white px-4 py-2 rounded-full">
                      Moderate
                    </span>
                  )}

                  {getChance(college) === "Risky" && (
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full">
                      Risky
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}