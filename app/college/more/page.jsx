"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaStar,
  FaRupeeSign,
  FaFilter,
  FaUniversity,
} from "react-icons/fa";

const formatPackage = (amount) => {
  if (!amount) return "N/A";
  return (amount / 100000).toFixed(1);
};

async function getAllColleges() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/college`, {
    cache: "no-store",
  });

  if (!res.ok) return [];

  const colleges = await res.json();

  return colleges
    .filter((c) => c.status === "active")
    .map((c) => ({
      ...c,
      _id: c._id.toString(),
      coverImage: c.images?.[0]?.url || null,
    }));
}

export default function AllCollegesPage() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  useEffect(() => {
    getAllColleges().then(setColleges);
  }, []);

  const states = useMemo(
    () => [...new Set(colleges.map((c) => c.state).filter(Boolean))],
    [colleges]
  );

  const filtered = useMemo(() => {
    return colleges.filter((c) => {
      const matchSearch = c.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchState = stateFilter ? c.state === stateFilter : true;

      return matchSearch && matchState;
    });
  }, [colleges, search, stateFilter]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">All Colleges</h1>
          <p className="text-blue-100 mt-1">
            Explore medical, management, engineering & more
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-12 gap-6">
        {/* Filters */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-white rounded-xl shadow p-5 sticky top-6">
            <div className="flex items-center gap-2 mb-5 text-blue-600">
              <FaFilter />
              <h2 className="font-semibold text-gray-800">Filters</h2>
            </div>

            <div>
              <p className="font-medium text-sm mb-2">State</p>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                <option value="">All States</option>
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setStateFilter("")}
              className="w-full mt-6 bg-slate-100 py-2 rounded-lg hover:bg-slate-200"
            >
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Content */}
        <section className="col-span-12 lg:col-span-9 space-y-4">
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colleges..."
              className="w-full pl-11 py-3 border rounded-xl"
            />
          </div>

          {/* Cards */}
          {filtered.map((college) => (
            <Link
              key={college._id}
              href={`/college/${college._id}`}
              className="block"
            >
              <div className="bg-white rounded-xl shadow hover:shadow-xl transition">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-72 h-52 bg-slate-100 flex items-center justify-center">
                    {college.coverImage ? (
                      <img
                        src={college.coverImage}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FaUniversity className="text-5xl text-blue-500" />
                    )}
                  </div>

                  <div className="flex-1 p-6">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-bold text-xl">
                          {college.name}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <FaMapMarkerAlt /> {college.city}, {college.state}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm">
                        <FaStar /> {college.rating || 4.0}
                      </div>
                    </div>

                    <div className="mt-4 text-sm text-gray-600 line-clamp-2">
                      {college.description}
                    </div>

                    <div className="mt-4 text-sm">
                      <span className="font-semibold">Category:</span>{" "}
                      {college.collegeCategory}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
