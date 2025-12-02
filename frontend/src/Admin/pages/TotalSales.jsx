import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const TotalSales = () => {
  const [filter, setFilter] = useState("monthly");
  const [salesData, setSalesData] = useState([]);
  const [totalSales, setTotalSales] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSalesData();
  }, [filter]);

  const fetchSalesData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/orders/sales-data?filter=${filter}`
      );
      setSalesData(res.data.chartData);
      setTotalSales(res.data.totalSales);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load sales data");
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
      >
        ← Back
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
        💰 Total Sales Overview
      </h1>

      {/* Toggle Buttons */}
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => setFilter("weekly")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "weekly"
              ? "bg-yellow-400 text-black font-semibold"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          Week
        </button>
        <button
          onClick={() => setFilter("monthly")}
          className={`px-4 py-2 rounded-full text-sm ${
            filter === "monthly"
              ? "bg-yellow-400 text-black font-semibold"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          Month
        </button>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            📊 Sales Chart
          </h2>
          <p className="text-sm text-gray-600">
            Total Sales: ₹<strong>{totalSales}</strong>
          </p>
        </div>

        <div className="w-full h-[200px] sm:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={filter === "weekly" ? "day" : "month"} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#facc15"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TotalSales;
