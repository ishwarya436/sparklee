import React from "react";
import {
  HomeIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import Sidebar from "./Sidebar.jsx";
import HeaderCard from "../HeaderCard.jsx";
import JobsList from "./JobList.jsx";
import EarningsBarChart from "./EarningsBarChart.jsx";

// import JobDetails from "./JobDetails.jsx";
// import UpcomingJobs from "./UpcomingJobs.jsx";

export default function Dashboard() {
  // Example request data
  const requests = [
    {
      name: "Sarah Johnson",
      details: "SUV - Toyota RAV4 · Premium wash",
      time: "Downtown car Hub · 10:30 AM",
    },
    {
      name: "Michael Roberts",
      details: "SUV - Toyota",
      time: "Downtown car Hub · 10:30 AM",
    },
    {
      name: "Sarah Johnson",
      details: "SUV - Toyota RAV4 · Premium wash",
      time: "Downtown car Hub · 10:30 AM",
    },
  ];

  return (
    <div classN ame="bg-gray-100 min-h-screen">
      <div className="flex h-screen w-screen">
        {/* Sidebar */}
        <div className="flex h-screen overflow-hidden bg-slate-50">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white p-10 overflow-hidden">
          <h2 className="text-1xl font-bold text-black-700 mb-2 flex justify-between items-center">
            Welcome, Michael!
          </h2>
          <p className="text-gray-500 text-start mb-6">Friday June 10, 2023</p>

          <h2 className="text-xl font-bold  text-start text-gray-800 mb-2">
            Your Current Status
          </h2>
          <p className="text-gray-500 text-start mb-6">
            Toggle your availability for new wash requests
          </p>

          {/* Jobs List */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
             
            </h1>
            <JobsList />
          </div>

          {/* Job Details (uncomment when ready) */}
          {/* <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-6">
            <JobDetails />
          </div> */}

          {/* Upcoming Jobs (uncomment when ready) */}
          {/* <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-6">
            <UpcomingJobs />
          </div> */}

          {/* Earnings Bar Chart */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Earnings</h1>
            <EarningsBarChart />
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-6">
            <HeaderCard />
          </div>
        </div>
      </div>
    </div>
  );
}
