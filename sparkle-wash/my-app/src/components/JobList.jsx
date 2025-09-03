// src/components/JobsList.jsx
import { Clock, MapPin, Car, Bike } from "lucide-react";
import React from "react";  
//import JobsList from "../JobsList";                
import Dashboard from "./DashBoard.jsx";


const jobs = [
  {
    id: 1,
    name: "Sarah Johnson",
    vehicle: "SUV - Toyota RAV4 • Premium Wash",
    location: "Downtown Car Hub",
    time: "10:30 AM",
    status: "In Progress",
    icon: <Car className="text-orange-500" size={28} />,
  },
  {
    id: 2,
    name: "Michael Roberts",
    vehicle: "Sedan - Honda Accord • Standard Wash",
    location: "Westside Mall Parking",
    time: "11:15 AM",
    status: "Upcoming",
    icon: <Car className="text-blue-500" size={28} />,
  },
  {
    id: 3,
    name: "Emily Chen",
    vehicle: "Bike - Kawasaki Ninja • Basic Wash",
    location: "Parkview Apartments",
    time: "12:00 PM",
    status: "Upcoming",
    icon: <Bike className="text-indigo-500" size={28} />,
  },
];

export default function JobsList() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
        
        {/* New Requests */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">New Requests</h2>
            <a href="#" className="text-blue-600 text-sm font-medium">View All</a>
          </div>

          {/* Request Card */}
          <div className="space-y-4">
            {/* Sarah Johnson */}
            <div className="flex items-center justify-between p-4 border rounded-xl">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  🚗
                </div>
                <div>
                  <h3 className="font-semibold">Sarah Johnson</h3>
                  <p className="text-sm text-gray-600">SUV • Toyota RAV4 • Premium Wash</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <span>📍 Downtown Car Hub</span>
                    <span>⏰ 10:30 AM</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className="bg-yellow-400 text-black font-semibold px-3 py-1 rounded-md">
                  €35.00
                </span>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-red-400 text-red-500 rounded-md text-sm">Decline</button>
                  <button className="px-3 py-1 bg-yellow-400 text-black rounded-md text-sm">Accept</button>
                </div>
              </div>
            </div>

            {/* Michael Roberts */}
            <div className="flex items-center justify-between p-4 border rounded-xl">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  🚗
                </div>
                <div>
                  <h3 className="font-semibold">Michael Roberts</h3>
                  <p className="text-sm text-gray-600">Sedan • Honda Accord • Standard Wash</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <span>📍 Westside Mall Parking</span>
                    <span>⏰ 11:15 AM</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className="bg-yellow-400 text-black font-semibold px-3 py-1 rounded-md">
                  €25.00
                </span>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-red-400 text-red-500 rounded-md text-sm">Decline</button>
                  <button className="px-3 py-1 bg-yellow-400 text-black rounded-md text-sm">Accept</button>
                </div>
              </div>
            </div>

            {/* Emily Chen */}
            <div className="flex items-center justify-between p-4 border rounded-xl">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  🚴
                </div>
                <div>
                  <h3 className="font-semibold">Emily Chen</h3>
                  <p className="text-sm text-gray-600">Bike • Kawasaki Ninja • Basic Wash</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <span>📍 Parkview Apartments</span>
                    <span>⏰ 12:00 PM</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <span className="bg-yellow-400 text-black font-semibold px-3 py-1 rounded-md">
                  €18.50
                </span>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-red-400 text-red-500 rounded-md text-sm">Decline</button>
                  <button className="px-3 py-1 bg-yellow-400 text-black rounded-md text-sm">Accept</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Today's Schedule</h2>
            <a href="#" className="text-blue-600 text-sm font-medium">View All</a>
          </div>

          <div className="space-y-4">
            {/* John Davis */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">2:30</span>
                <div>
                  <h3 className="font-semibold">John Davis</h3>
                  <p className="text-sm text-gray-600">Car Wash - Premium</p>
                </div>
              </div>
              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-md text-sm">Completed</span>
            </div>

            {/* Alexandra Wong */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">4:15</span>
                <div>
                  <h3 className="font-semibold">Alexandra Wong</h3>
                  <p className="text-sm text-gray-600">Bike Wash - Standard</p>
                </div>
              </div>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-md text-sm">Upcoming</span>
            </div>

            {/* Robert Smith */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">5:45</span>
                <div>
                  <h3 className="font-semibold">Robert Smith</h3>
                  <p className="text-sm text-gray-600">Car Wash - Basic</p>
                </div>
              </div>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-md text-sm">Upcoming</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}








































































//     <div className="bg-white shadow rounded-xl p-5">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-lg font-semibold">Today's Jobs</h2>
//         <span className="text-sm text-gray-500">5 jobs for today</span>
//       </div>

//       {/* Job Cards */}
//       <div className="space-y-4">
//         {jobs.map((job) => (
//           <div
//             key={job.id}
//             className={`flex justify-between items-center p-4 rounded-xl border ${
//               job.status === "In Progress"
//                 ? "bg-orange-50 border-orange-300"
//                 : "bg-gray-50 border-gray-200"
//             }`}
//           >
//             {/* Left Section */}
//             <div className="flex items-start space-x-3">
//               <div className="flex-shrink-0">{job.icon}</div>
//               <div>
//                 <h3 className="font-semibold">{job.name}</h3>
//                 <p className="text-sm text-gray-600">{job.vehicle}</p>
//                 <div className="flex items-center text-sm text-gray-500 mt-1 space-x-3">
//                   <span className="flex items-center">
//                     <MapPin className="w-4 h-4 mr-1" />
//                     {job.location}
//                   </span>
//                   <span className="flex items-center">
//                     <Clock className="w-4 h-4 mr-1" />
//                     {job.time}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Right Section */}
//             <div className="flex items-center space-x-2">
//               <span
//                 className={`text-xs px-3 py-1 rounded-lg ${
//                   job.status === "In Progress"
//                     ? "bg-orange-100 text-orange-600"
//                     : "bg-blue-100 text-blue-600"
//                 }`}
//               >
//                 {job.status}
//               </span>
//               {job.status === "In Progress" ? (
//                 <button className="px-3 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 text-sm">
//                   Complete Job
//                 </button>
//               ) : (
//                 <button className="px-3 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 text-sm">
//                   Start Job
//                 </button>
//               )}
//               <button className="px-3 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 text-sm">
//                 Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }