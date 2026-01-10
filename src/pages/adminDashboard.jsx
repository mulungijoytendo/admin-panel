import React, { useState, useMemo, useEffect } from "react";
import { format } from "date-fns";
import {
  TrendingUp,
  DollarSign,
  Activity,
  Wallet,
  CreditCard,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

const AdminDashboard = () => {
  const today = useMemo(() => new Date(), []);
  const [range, setRange] = useState("today");
  const [customDate, setCustomDate] = useState(format(today, "yyyy-MM-dd"));
  const [loading, setLoading] = useState(false);

  const dashboardCards = [
    {
      title: "New Vendors",
      value: "24",
      icon: TrendingUp,
      gradient: "from-indigo-500 to-blue-500",
      iconBg: "from-indigo-100 to-blue-100",
      iconColor: "text-indigo-600",
      change: "+12%",
      subtitle: "this period",
    },
    {
      title: "New Customers",
      value: "156",
      icon: TrendingUp,
      gradient: "from-pink-500 to-rose-500",
      iconBg: "from-pink-100 to-rose-100",
      iconColor: "text-pink-600",
      change: "+18%",
      subtitle: "this period",
    },
    {
      title: "Total Sales",
      value: "UGX 8,450,000",
      icon: DollarSign,
      gradient: "from-violet-500 to-purple-500",
      iconBg: "from-violet-100 to-purple-100",
      iconColor: "text-violet-600",
      change: "+12.5%",
    },
    {
      title: "Total Orders",
      value: "342",
      icon: Activity,
      gradient: "from-green-500 to-emerald-500",
      iconBg: "from-green-100 to-emerald-100",
      iconColor: "text-green-600",
      change: "+8.2%",
    },
    {
      title: "Earnings This Period",
      value: "UGX 1,250,000",
      icon: Activity,
      gradient: "from-orange-500 to-amber-500",
      iconBg: "from-orange-100 to-amber-100",
      iconColor: "text-orange-600",
      change: "+15.3%",
    },
    {
      title: "Pending Payouts",
      value: "12",
      icon: Wallet,
      gradient: "from-red-500 to-pink-500",
      iconBg: "from-red-100 to-pink-100",
      iconColor: "text-red-600",
      change: null,
    },
    {
      title: "Loan Applications",
      value: "8",
      icon: CreditCard,
      gradient: "from-purple-500 to-indigo-500",
      iconBg: "from-purple-100 to-indigo-100",
      iconColor: "text-purple-600",
      change: null,
    },
    {
      title: "Pending Returns",
      value: "5",
      icon: RotateCcw,
      gradient: "from-orange-500 to-red-500",
      iconBg: "from-orange-100 to-red-100",
      iconColor: "text-orange-600",
      change: null,
    },
  ];

  const formattedDate = useMemo(() => {
    switch (range) {
      case "today":
        return format(today, "MMMM d, yyyy");
      case "thisWeek":
        return "this week";
      case "thisMonth":
        return format(today, "MMMM yyyy");
      case "thisYear":
        return format(today, "yyyy");
      case "custom":
        return customDate;
      default:
        return "today";
    }
  }, [range, customDate, today]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome back, Admin! 👋
            </h1>
            <p className="text-gray-600">
              Here's what's happening with your platform for {formattedDate}.
            </p>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative">
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                className="appearance-none bg-white border-2 border-blue-500 rounded-lg px-6 py-3 pr-10 text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer shadow-lg hover:shadow-xl transition-all"
              >
                <option value="today">Today</option>
                <option value="thisWeek">This Week</option>
                <option value="thisMonth">This Month</option>
                <option value="thisYear">This Year</option>
                <option value="custom">Custom Date</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 pointer-events-none" />
            </div>

            {range === "custom" && (
              <div>
                <input
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="border-2 border-blue-500 rounded-lg px-4 py-2 text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
                />
              </div>
            )}
          </div>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                <div className="relative p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${card.iconBg}`}
                    >
                      <Icon className={`w-6 h-6 ${card.iconColor}`} />
                    </div>
                    {card.change && (
                      <span className="text-green-500 text-sm font-semibold bg-green-50 px-2 py-1 rounded-lg">
                        {card.change}
                      </span>
                    )}
                  </div>

                  <h3 className="text-gray-600 text-sm font-medium mb-2">
                    {card.title}
                  </h3>

                  <p className="text-2xl font-bold text-gray-800 mb-1">
                    {card.value}
                  </p>

                  {card.subtitle && (
                    <p className="text-xs text-gray-500">{card.subtitle}</p>
                  )}
                  {card.title.includes("Earnings") && (
                    <p className="text-xs text-gray-500">for {formattedDate}</p>
                  )}

                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Placeholder for charts */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Dashboard Charts
          </h3>
          <p className="text-gray-600">
            Charts will be integrated once all dependencies are resolved.
          </p>
        </div>

        {/* Placeholder for recent activity */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Recent Activity
          </h3>
          <p className="text-gray-600">
            Recent transactions will appear here once API is connected.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
