"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  MapPin,
  Star,
  Calendar,
  Building,
  Mail,
  Phone,
  Globe,
  Award,
  TrendingUp,
  BookOpen,
  Briefcase,
  Image as ImageIcon,
  ChevronRight,
  Download,
  ExternalLink,
  Home,
  GraduationCap,
  DollarSign,
  Percent,
} from "lucide-react";

export default function CollegePage() {
  const { id } = useParams();
  const [college, setCollege] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchCollege = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/college/${id}`, {
          cache: "no-store",
        });

        if (!res.ok) {
          setCollege(null);
          return;
        }

        const json = await res.json();

        // Handle both {data:{}} and direct object
        const data = json?.data || json;
        setCollege(data);
      } catch (error) {
        console.error("Error fetching college:", error);
        setCollege(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCollege();
  }, [id]);

  const tabs = [
    { id: "overview", label: "Overview", icon: <Building size={20} /> },
    { id: "courses", label: "Courses", icon: <BookOpen size={20} /> },
    { id: "placement", label: "Placements", icon: <Briefcase size={20} /> },
    { id: "gallery", label: "Gallery", icon: <ImageIcon size={20} /> },
    { id: "about", label: "About", icon: <GraduationCap size={20} /> },
  ];

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!college) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">College Not Found</h2>
          <a
            href="/colleges"
            className="inline-flex items-center gap-2 text-blue-600"
          >
            <Home size={18} />
            Browse Colleges
          </a>
        </div>
      </div>
    );
  }

  /* ================= PAGE ================= */
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold">{college.name}</h1>
          <div className="flex flex-wrap gap-4 mt-4">
            <Badge icon={<MapPin size={16} />} text={`${college.city}, ${college.state}`} />
            <Badge icon={<Building size={16} />} text={college.collegeCategory} />
            <Badge
              icon={<Star size={16} className="fill-yellow-400 text-yellow-400" />}
              text={`${college.rating || "NA"} / 5`}
            />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 -mt-10">
        {/* TABS */}
        <div className="bg-white rounded-xl shadow flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-4 flex items-center justify-center gap-2 font-medium ${
                activeTab === tab.id
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div className="bg-white mt-6 rounded-xl shadow p-6">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 gap-6">
              <Info label="Established" value={college.establishedYear} icon={<Calendar />} />
              <Info label="Accreditation" value={college.accreditation} icon={<Award />} />
              <Info label="Email" value={college.email} icon={<Mail />} />
              <Info label="Phone" value={college.phone} icon={<Phone />} />
              <Info label="Website" value={college.website} icon={<Globe />} link />
              <Info
                label="Address"
                value={`${college.address}, ${college.city}, ${college.state}`}
                icon={<MapPin />}
              />
            </div>
          )}

          {/* COURSES */}
          {activeTab === "courses" && (
            <div className="grid md:grid-cols-2 gap-6">
              {college.courses?.length ? (
                college.courses.map((c, i) => (
                  <div key={i} className="border rounded-lg p-4">
                    <h3 className="font-bold text-lg">
                      {c.course?.name || "Course"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {c.level} • {c.duration}
                    </p>
                    <p className="mt-2 font-semibold">
                      ₹
                      {(c.fees?.tuitionFee || 0) +
                        (c.fees?.otherFee || 0)}
                    </p>
                  </div>
                ))
              ) : (
                <p>No courses available</p>
              )}
            </div>
          )}

          {/* PLACEMENT */}
          {activeTab === "placement" && (
            <div className="grid md:grid-cols-3 gap-6">
              <Stat
                icon={<DollarSign />}
                label="Average Package"
                value={college.placement?.averagePackage}
              />
              <Stat
                icon={<TrendingUp />}
                label="Highest Package"
                value={college.placement?.highestPackage}
              />
              <Stat
                icon={<Percent />}
                label="Placement %"
                value={college.placement?.placementPercentage}
              />
            </div>
          )}

          {/* GALLERY */}
          {activeTab === "gallery" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {college.images?.length ? (
                college.images.map((img, i) => (
                  <img
                    key={i}
                    src={img.url}
                    alt={img.caption || "College image"}
                    className="h-60 w-full object-cover rounded-lg"
                  />
                ))
              ) : (
                <p>No images uploaded</p>
              )}
            </div>
          )}

          {/* ABOUT */}
          {activeTab === "about" && (
            <p className="leading-relaxed text-gray-700">
              {college.description || "Description coming soon."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

const Badge = ({ icon, text }) => (
  <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full">
    {icon}
    {text}
  </span>
);

const Info = ({ icon, label, value, link }) => (
  <div className="flex items-start gap-3">
    <div className="text-blue-600">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      {link ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-medium"
        >
          {value}
        </a>
      ) : (
        <p className="font-medium">{value || "—"}</p>
      )}
    </div>
  </div>
);

const Stat = ({ icon, label, value }) => (
  <div className="border rounded-xl p-6 text-center">
    <div className="mx-auto w-10 h-10 flex items-center justify-center text-blue-600">
      {icon}
    </div>
    <p className="text-2xl font-bold mt-2">
      {value ? `₹${value}` : "NA"}
    </p>
    <p className="text-sm text-gray-500">{label}</p>
  </div>
);
