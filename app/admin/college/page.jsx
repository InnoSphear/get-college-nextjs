"use client";

import SideBar from "@/components/adminComponents/SideBar";
import { useEffect, useState } from "react";

const CollegeAdminPage = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  const emptyCourse = {
    course: "",
    level: "UG",
    duration: "",
    seats: "",
    fees: {
      tuitionFee: "",
      otherFee: "",
      currency: "INR",
    },
    examsAccepted: [""],
  };

  const [form, setForm] = useState({
    name: "",
    code: "",
    collegeCategory: "Management",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    website: "",
    establishedYear: "",
    accreditation: "NA",
    logo: "",
    description: "",
    rating: 0,
    status: "active",

    placement: {
      averagePackage: "",
      highestPackage: "",
      placementPercentage: "",
    },

    images: [{ url: "", caption: "" }],
    courses: [emptyCourse],
  });

  /* ================= FETCH COLLEGES ================= */
  const fetchColleges = async () => {
    try {
      const res = await fetch("/api/college", { cache: "no-store" }); // ✅ fixed
      if (!res.ok) throw new Error("Failed to fetch colleges");
      const data = await res.json();
      setColleges(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Fetch colleges error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  /* ================= BASIC ================= */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ================= PLACEMENT ================= */
  const handlePlacement = (e) =>
    setForm({
      ...form,
      placement: { ...form.placement, [e.target.name]: e.target.value },
    });

  /* ================= IMAGES ================= */
  const handleImage = (i, field, value) => {
    const images = [...form.images];
    images[i][field] = value;
    setForm({ ...form, images });
  };

  const addImage = () =>
    setForm({ ...form, images: [...form.images, { url: "", caption: "" }] });

  /* ================= COURSES ================= */
  const handleCourse = (i, field, value) => {
    const courses = [...form.courses];
    courses[i][field] = value;
    setForm({ ...form, courses });
  };

  const handleFees = (i, field, value) => {
    const courses = [...form.courses];
    courses[i].fees[field] = value;
    setForm({ ...form, courses });
  };

  const handleExam = (i, j, value) => {
    const courses = [...form.courses];
    courses[i].examsAccepted[j] = value;
    setForm({ ...form, courses });
  };

  const addExam = (i) => {
    const courses = [...form.courses];
    courses[i].examsAccepted.push("");
    setForm({ ...form, courses });
  };

  const addCourse = () =>
    setForm({ ...form, courses: [...form.courses, emptyCourse] });

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      establishedYear: Number(form.establishedYear),
      rating: Number(form.rating),

      placement: {
        averagePackage: Number(form.placement.averagePackage),
        highestPackage: Number(form.placement.highestPackage),
        placementPercentage: Number(form.placement.placementPercentage),
      },

      courses: form.courses.map((c) => ({
        course: c.course,
        level: c.level,
        duration: c.duration,
        seats: Number(c.seats),
        fees: {
          tuitionFee: Number(c.fees.tuitionFee),
          otherFee: Number(c.fees.otherFee || 0),
          currency: c.fees.currency,
        },
        examsAccepted: c.examsAccepted.filter(Boolean),
      })),
    };

    try {
      const res = await fetch("/api/college", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to add college");

      alert("College added successfully");
      fetchColleges();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Error adding college");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SideBar />

      <main className="flex-1 p-6 space-y-10 overflow-y-auto">
        {/* ================= TABLE ================= */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h1 className="text-2xl font-bold mb-4">All Colleges</h1>
          {loading ? (
            "Loading..."
          ) : (
            <table className="w-full border text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Code</th>
                  <th className="border p-2">Category</th>
                  <th className="border p-2">City</th>
                  <th className="border p-2">Year</th>
                  <th className="border p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((c) => (
                  <tr key={c._id}>
                    <td className="border p-2">{c.name}</td>
                    <td className="border p-2">{c.code}</td>
                    <td className="border p-2">{c.collegeCategory}</td>
                    <td className="border p-2">{c.city}</td>
                    <td className="border p-2">{c.establishedYear}</td>
                    <td className="border p-2">{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* ================= FORM ================= */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-6"
        >
          <h2 className="text-xl font-bold">Add College</h2>

          {/* BASIC */}
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "name",
              "code",
              "email",
              "phone",
              "address",
              "city",
              "state",
              "country",
              "website",
              "accreditation",
              "logo",
            ].map((f) => (
              <input
                key={f}
                name={f}
                placeholder={f.replace(/([A-Z])/g, " $1")}
                onChange={handleChange}
                className="border p-2"
              />
            ))}

            <input
              name="establishedYear"
              type="number"
              placeholder="Established Year"
              onChange={handleChange}
              className="border p-2"
            />

            <select
              name="collegeCategory"
              onChange={handleChange}
              className="border p-2"
            >
              {[
                "Management",
                "Engineering",
                "Medical",
                "Dental",
                "Pharmacy",
                "Law",
                "Architecture",
                "Arts",
                "Computer Application",
                "Other",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <input
              name="rating"
              type="number"
              step="0.1"
              placeholder="Rating"
              onChange={handleChange}
              className="border p-2"
            />

            <select name="status" onChange={handleChange} className="border p-2">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* PLACEMENT */}
          <div className="grid md:grid-cols-3 gap-4">
            <input
              name="averagePackage"
              placeholder="Average Package"
              onChange={handlePlacement}
              className="border p-2"
            />
            <input
              name="highestPackage"
              placeholder="Highest Package"
              onChange={handlePlacement}
              className="border p-2"
            />
            <input
              name="placementPercentage"
              placeholder="Placement %"
              onChange={handlePlacement}
              className="border p-2"
            />
          </div>

          {/* IMAGES */}
          <div>
            <h3 className="font-semibold">Images</h3>
            {form.images.map((img, i) => (
              <div key={i} className="flex gap-2 mt-2">
                <input
                  placeholder="Image URL"
                  className="border p-2 w-full"
                  onChange={(e) => handleImage(i, "url", e.target.value)}
                />
                <input
                  placeholder="Caption"
                  className="border p-2 w-full"
                  onChange={(e) => handleImage(i, "caption", e.target.value)}
                />
              </div>
            ))}
            <button type="button" onClick={addImage} className="text-blue-600">
              + Add Image
            </button>
          </div>

          {/* COURSES */}
          <div>
            <h3 className="font-semibold text-lg">Courses</h3>

            {form.courses.map((c, i) => (
              <div key={i} className="border p-4 rounded mt-4 space-y-2">
                <input
                  placeholder="Course ObjectId"
                  onChange={(e) => handleCourse(i, "course", e.target.value)}
                  className="border p-2 w-full"
                />

                <select
                  onChange={(e) => handleCourse(i, "level", e.target.value)}
                  className="border p-2 w-full"
                >
                  <option>UG</option>
                  <option>PG</option>
                  <option>Diploma</option>
                  <option>PhD</option>
                </select>

                <input
                  placeholder="Duration"
                  onChange={(e) => handleCourse(i, "duration", e.target.value)}
                  className="border p-2 w-full"
                />

                <input
                  placeholder="Seats"
                  onChange={(e) => handleCourse(i, "seats", e.target.value)}
                  className="border p-2 w-full"
                />

                <input
                  placeholder="Tuition Fee"
                  onChange={(e) => handleFees(i, "tuitionFee", e.target.value)}
                  className="border p-2 w-full"
                />

                <input
                  placeholder="Other Fee"
                  onChange={(e) => handleFees(i, "otherFee", e.target.value)}
                  className="border p-2 w-full"
                />

                {c.examsAccepted.map((_, j) => (
                  <input
                    key={j}
                    placeholder="Exam ObjectId"
                    onChange={(e) => handleExam(i, j, e.target.value)}
                    className="border p-2 w-full"
                  />
                ))}

                <button
                  type="button"
                  onClick={() => addExam(i)}
                  className="text-blue-600"
                >
                  + Add Exam
                </button>
              </div>
            ))}

            <button type="button" onClick={addCourse} className="text-blue-700">
              + Add Course
            </button>
          </div>

          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="border p-2 w-full"
          />

          <button className="bg-black text-white py-3 rounded w-full">
            Save College
          </button>
        </form>
      </main>
    </div>
  );
};

export default CollegeAdminPage;
