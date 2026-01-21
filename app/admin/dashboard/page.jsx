"use client";

import SideBar from "@/components/adminComponents/SideBar";
import { useEffect, useState } from "react";

const DashboardPage = () => {
  const [totalColleges, setTotalColleges] = useState(0);
  const [recentColleges, setRecentColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  const parseResponse = async (res) => {
    const json = await res.json();
    return Array.isArray(json) ? json : json.data || [];
  };

  /* ================= FETCH COLLEGE DATA ================= */
  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/college", {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch dashboard data");
      }

      const colleges = await parseResponse(res);

      setTotalColleges(colleges.length);
      setRecentColleges(colleges.slice(0, 5));
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen">
        <SideBar />
        <div className="flex-1 flex items-center justify-center text-lg font-semibold">
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SideBar />

      <main className="flex-1 p-4 md:p-6 space-y-8 overflow-y-auto">
        {/* ================= HEADER ================= */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            College Admin Dashboard
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            College management overview
          </p>
        </div>

        {/* ================= STATS ================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard title="Total Colleges" value={totalColleges} />
        </section>

        {/* ================= BAR CHART ================= */}
        <section className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-4">College Growth Snapshot</h3>
          <BarChart value={totalColleges} />
        </section>

        {/* ================= RECENT COLLEGES ================= */}
        <section className="bg-white p-4 md:p-6 rounded-xl shadow">
          <h2 className="text-lg md:text-xl font-bold mb-4">
            Recently Added Colleges
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-[700px] w-full border text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Category</th>
                  <th className="border p-2">City</th>
                  <th className="border p-2">Established</th>
                  <th className="border p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentColleges.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50">
                    <td className="border p-2 font-medium">{c.name}</td>
                    <td className="border p-2">{c.collegeCategory}</td>
                    <td className="border p-2">{c.city}</td>
                    <td className="border p-2">{c.establishedYear}</td>
                    <td className="border p-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          c.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {recentColleges.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="border p-4 text-center text-gray-500"
                    >
                      No colleges found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;

/* ================= UI COMPONENTS ================= */

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <p className="text-gray-500 text-xs uppercase">{title}</p>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

/* ================= SIMPLE BAR ================= */
const BarChart = ({ value }) => (
  <div className="h-32 flex items-end">
    <div
      className="w-16 bg-blue-600 rounded-t"
      style={{ height: `${Math.min(value * 5, 100)}%` }}
    />
    <span className="ml-4 text-sm text-gray-600 self-end">
      {value} colleges
    </span>
  </div>
);
