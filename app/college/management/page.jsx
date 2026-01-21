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

// Fetch management colleges from internal API
async function getManagementColleges() {
  try {
    const res = await fetch("/api/college", { cache: "no-store" });
    if (!res.ok) {
      console.error("Failed to fetch colleges");
      return [];
    }
    const colleges = await res.json();
    return colleges
      .filter((c) => c.collegeCategory === "Management" && c.status === "active")
      .map((c) => ({
        ...c,
        _id: c._id.toString(),
        coverImage: c.images?.[0]?.url || null,
      }));
  } catch (error) {
    console.error("Error fetching colleges:", error);
    return [];
  }
}

// Format package amount in LPA
const formatPackage = (amount) => {
  if (!amount) return "N/A";
  return (amount / 100000).toFixed(1);
};

export default function ManagementPage() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [feesFilter, setFeesFilter] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch colleges on mount
  useEffect(() => {
    setLoading(true);
    getManagementColleges().then((data) => {
      setColleges(data);
      setLoading(false);
    });
  }, []);

  // Unique states for filter dropdown
  const states = useMemo(
    () => [...new Set(colleges.map((c) => c.state).filter(Boolean))],
    [colleges]
  );

  // Filter colleges based on search & filters
  const filtered = useMemo(() => {
    return colleges.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchState = stateFilter ? c.state === stateFilter : true;
      const matchRating = ratingFilter ? (c.rating || 0) >= Number(ratingFilter) : true;
      const matchFees = feesFilter
        ? (c.placement?.averagePackage || 0) / 100000 <= Number(feesFilter)
        : true;

      return matchSearch && matchState && matchRating && matchFees;
    });
  }, [colleges, search, stateFilter, ratingFilter, feesFilter]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">Management Colleges</h1>
          <p className="text-blue-100 mt-1">Discover top MBA & Management institutes in India</p>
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

            {/* State Filter */}
            <div className="mb-5">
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

            {/* Rating Filter */}
            <div className="mb-5">
              <p className="font-medium text-sm mb-2">Min Rating</p>
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                <option value="">Any</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="4.5">4.5+</option>
              </select>
            </div>

            {/* Fees Filter */}
            <div>
              <p className="font-medium text-sm mb-2">Avg Package (LPA)</p>
              <select
                value={feesFilter}
                onChange={(e) => setFeesFilter(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                <option value="">Any</option>
                <option value="10">Up to 10</option>
                <option value="20">Up to 20</option>
                <option value="30">Up to 30</option>
              </select>
            </div>

            <button
              onClick={() => {
                setStateFilter("");
                setRatingFilter("");
                setFeesFilter("");
              }}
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
              className="w-full pl-11 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Loading */}
          {loading && <p className="text-gray-500 mt-4">Loading colleges...</p>}

          {/* Cards */}
          {!loading && filtered.length === 0 && (
            <p className="text-gray-500 mt-4">No colleges found.</p>
          )}

          {!loading &&
            filtered.map((college) => (
              <Link
                key={college._id}
                href={`/college/${college._id}`}
                className="block perspective-[1200px]"
              >
                <div className="bg-white rounded-xl shadow transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.01] transform-gpu">
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="w-full md:w-72 h-52 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                      {college.coverImage ? (
                        <img
                          src={college.coverImage}
                          className="w-full h-full object-cover rounded-l-xl"
                          alt={college.name}
                        />
                      ) : (
                        <FaUniversity className="text-5xl text-blue-600 opacity-60" />
                      )}
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-bold text-xl text-gray-800">
                            {college.name}
                          </h3>

                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <FaMapMarkerAlt className="text-blue-500" /> {college.city},{" "}
                            {college.state}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm h-fit">
                          <FaStar /> {college.rating || 4.2}
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                        {college.description}
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-5 text-sm">
                        <div className="bg-slate-50 p-3 rounded-lg">
                          <p className="text-gray-500">Avg Package</p>
                          <p className="font-semibold flex items-center gap-1">
                            <FaRupeeSign className="text-blue-600" />
                            {formatPackage(college.placement?.averagePackage)} LPA
                          </p>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg">
                          <p className="text-gray-500">Highest</p>
                          <p className="font-semibold flex items-center gap-1">
                            <FaRupeeSign className="text-blue-600" />
                            {formatPackage(college.placement?.highestPackage)} LPA
                          </p>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg">
                          <p className="text-gray-500">Courses</p>
                          <p className="font-semibold">{college.courses?.length || 0}</p>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-6">
                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg hover:opacity-90">
                          Apply Now
                        </button>
                        <button className="border border-blue-600 text-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-50">
                          Brochure
                        </button>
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
