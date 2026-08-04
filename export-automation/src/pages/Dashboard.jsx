import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import SearchBar from "../components/SearchBar";
import BuyerTable from "../components/BuyerTable";
import RecentActivity from "../components/RecentActivity";
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCount();
  }, []);

  async function fetchCount() {
    try {
      const response = await api.get("buyers/");
      setTotal(response.data.length);
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-6">

          <SearchBar />

          <div className="grid grid-cols-4 gap-5">

            <StatCard
title="Total Buyers"
value={total}
/>
            <StatCard title="Valid Emails" value="900" />
            <StatCard title="Sent Emails" value="850" />
            <StatCard title="Failed Emails" value="50" />

          </div>

          <div className="grid grid-cols-3 gap-5 mt-8">

            <div className="col-span-2">

              <BuyerTable />

            </div>

            <RecentActivity />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;