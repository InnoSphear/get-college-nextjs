"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Star, ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  "Management",
  "Engineering",
  "Medical",
  "Science",
  "Arts",
  "Commerce",
  "Education",
  "Pharmacy",
  "Paramedical",
  "Computer Applications",
];

const TopCollege = () => {
  const router = useRouter();
  const [colleges, setColleges] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Management");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(3);

  // Responsive items per page
  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth < 640) setPerPage(2);
      else setPerPage(3);
    };
    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, []);

  // Fetch colleges
  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await fetch("/api/college", { cache: "no-store" }); // ✅ fixed
        if (!res.ok) throw new Error("Failed to fetch colleges");
        const data = await res.json();
        setColleges(data.filter((c) => c.status === "active"));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchColleges();
  }, []);

  // Filter by category
  const filteredColleges = useMemo(
    () => colleges.filter((c) => c.collegeCategory === selectedCategory),
    [colleges, selectedCategory]
  );

  const totalPages = Math.ceil(filteredColleges.length / perPage);

  const paginatedColleges = filteredColleges.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const getCourseName = (college) =>
    college.courses?.[0]?.course?.name || "MBA / UG Program";

  const getFeeText = (college) => {
    const fee = college.courses?.[0]?.fees?.tuitionFee;
    if (!fee) return "Fees not disclosed";
    return fee >= 100000
      ? `₹ ${(fee / 100000).toFixed(1)} L Total`
      : `₹ ${fee.toLocaleString()}`;
  };

  if (loading) {
    return <div className="py-16 text-center text-gray-500">Loading...</div>;
  }

  return (
    <section className="bg-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Top Colleges</h2>
            <p className="text-gray-500 text-sm">Curated colleges across India</p>
          </div>

          <button
            onClick={() => router.push("/college/more")}
            className="text-sm font-medium border px-4 py-2 rounded-md hover:bg-black hover:text-white transition"
          >
            View All
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                selectedCategory === cat
                  ? "border-black text-black"
                  : "border-gray-300 text-gray-500 hover:border-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedColleges.map((college) => (
            <div
              key={college._id}
              className="border rounded-lg p-4 hover:shadow-md transition bg-white"
            >
              {/* Header */}
              <div className="flex gap-3 mb-3">
                <img
                  src={college.logo || "/college-placeholder.png"} // fallback
                  alt={college.name}
                  className="w-12 h-12 object-contain rounded-md border"
                />

                <div>
                  <h3
                    onClick={() => router.push(`/college/${college._id}`)}
                    className="font-semibold text-sm text-gray-900 cursor-pointer hover:text-blue-600"
                  >
                    {college.name}
                  </h3>

                  <p className="flex items-center text-xs text-gray-500 mt-1">
                    <MapPin size={12} className="mr-1" />
                    {college.city}, {college.state}
                  </p>
                </div>
              </div>

              {/* Rating */}
              {college.rating && (
                <div className="flex items-center gap-1 text-xs mb-2">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{college.rating}/10</span>
                </div>
              )}

              {/* Course */}
              <p className="text-sm font-medium text-gray-900">{getCourseName(college)}</p>

              {/* Fees */}
              <p className="text-xs text-gray-600 mb-4">{getFeeText(college)}</p>

              {/* CTA */}
              <button
                onClick={() => router.push(`/college/${college._id}`)}
                className="w-full text-xs font-medium border py-2 rounded-md hover:bg-black hover:text-white transition"
              >
                Courses & Fees
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-2 border rounded disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 text-sm border rounded ${
                  page === i + 1 ? "bg-black text-white" : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-2 border rounded disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TopCollege;
