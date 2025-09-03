import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Mon", Car: 45, Bike: 20 },
  { name: "Tue", Car: 65, Bike: 30 },
  { name: "Wed", Car: 35, Bike: 15 },
  { name: "Thu", Car: 55, Bike: 25 },
  { name: "Fri", Car: 65, Bike: 30 },
  { name: "Sat", Car: 80, Bike: 40 },
  { name: "Sun", Car: 0, Bike: 0 },
];

export default function EarningsBarChart() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Recent Earnings */}
      <div className="col-span-2 bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Earnings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Car" fill="#1D4ED8" name="Car Washes" />
            <Bar dataKey="Bike" fill="#FACC15" name="Bike Washes" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Earnings Summary */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Earnings Summary</h2>

        {/* This Week */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">This Week</span>
          <span className="text-blue-600 font-semibold">₹355.00</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded">
          <div className="bg-blue-600 h-2 rounded w-4/5"></div>
        </div>

        {/* Pending Payments */}
        <div className="flex justify-between items-center my-2">
          <span className="text-sm text-gray-600">Pending Payments</span>
          <span className="text-yellow-500 font-semibold">₹78.50</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded">
          <div className="bg-yellow-400 h-2 rounded w-1/4"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-sm text-gray-500">Completed Jobs</p>
            <p className="text-lg font-bold">16</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-sm text-gray-500">Rating</p>
            <p className="text-lg font-bold text-green-600">
              4.8 <span className="text-green-600">✔</span>
            </p>
          </div>
        </div>

        {/* Link */}
        <button className="w-full mt-4 text-blue-600 text-sm font-medium flex justify-center items-center">
          View Complete History →
        </button>
      </div>
    </div>
  );
}
