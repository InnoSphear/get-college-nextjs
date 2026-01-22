"use client";

import SideBar from "@/components/adminComponents/SideBar";
import { useEffect, useState } from "react";

const CollegeAdminPage = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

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
    courses: [{ ...emptyCourse }],
  });

  const fetchColleges = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/college");
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setColleges(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to load colleges.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlacement = (e) =>
    setForm({
      ...form,
      placement: { ...form.placement, [e.target.name]: e.target.value },
    });

  const handleImage = (i, field, value) => {
    const images = [...form.images];
    images[i][field] = value;
    setForm({ ...form, images });
  };

  const addImage = () =>
    setForm({ ...form, images: [...form.images, { url: "", caption: "" }] });

  const removeImage = (index) => {
    if (form.images.length > 1) {
      const images = form.images.filter((_, i) => i !== index);
      setForm({ ...form, images });
    }
  };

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

  const removeExam = (courseIndex, examIndex) => {
    if (form.courses[courseIndex].examsAccepted.length > 1) {
      const courses = [...form.courses];
      courses[courseIndex].examsAccepted = courses[courseIndex].examsAccepted.filter((_, j) => j !== examIndex);
      setForm({ ...form, courses });
    }
  };

  const addCourse = () =>
    setForm({
      ...form,
      courses: [...form.courses, { ...emptyCourse, examsAccepted: [""] }],
    });

  const removeCourse = (index) => {
    if (form.courses.length > 1) {
      const courses = form.courses.filter((_, i) => i !== index);
      setForm({ ...form, courses });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (!form.name.trim()) throw new Error("College name is required");
      if (!form.code.trim()) throw new Error("College code is required");
      if (!form.address.trim()) throw new Error("Address is required");
      if (!form.city.trim()) throw new Error("City is required");
      if (!form.state.trim()) throw new Error("State is required");
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
        throw new Error("Valid email is required");
      if (!form.phone.trim() || form.phone.length < 10)
        throw new Error("Valid phone number is required");
      if (!form.establishedYear || isNaN(form.establishedYear))
        throw new Error("Valid established year is required");

      for (let i = 0; i < form.courses.length; i++) {
        const c = form.courses[i];
        if (!c.course.trim())
          throw new Error(`Course ${i + 1}: Course name is required`);
        if (!c.duration.trim())
          throw new Error(`Course ${i + 1}: Duration is required`);
        if (!c.fees.tuitionFee || Number(c.fees.tuitionFee) <= 0)
          throw new Error(`Course ${i + 1}: Valid tuition fee is required`);
      }

      const payload = {
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        collegeCategory: form.collegeCategory,
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        country: form.country.trim(),
        establishedYear: Number(form.establishedYear),
        accreditation: form.accreditation.trim(),
        status: form.status,
        rating: Number(form.rating) || 0,
      };

      if (form.website.trim()) payload.website = form.website.trim();
      if (form.logo.trim()) payload.logo = form.logo.trim();
      if (form.description.trim()) payload.description = form.description.trim();

      const hasPlacement =
        form.placement.averagePackage ||
        form.placement.highestPackage ||
        form.placement.placementPercentage;

      if (hasPlacement) {
        payload.placement = {};
        if (form.placement.averagePackage)
          payload.placement.averagePackage = Number(form.placement.averagePackage);
        if (form.placement.highestPackage)
          payload.placement.highestPackage = Number(form.placement.highestPackage);
        if (form.placement.placementPercentage)
          payload.placement.placementPercentage = Number(form.placement.placementPercentage);
      }

      const validImages = form.images
        .filter((img) => img.url.trim())
        .map((img) => ({
          url: img.url.trim(),
          caption: img.caption.trim() || "College Image",
        }));

      if (validImages.length > 0) payload.images = validImages;

      payload.courses = form.courses.map((c) => {
        const courseData = {
          course: c.course.trim(),
          level: c.level,
          duration: c.duration.trim(),
          fees: {
            tuitionFee: Number(c.fees.tuitionFee),
            otherFee: Number(c.fees.otherFee) || 0,
            currency: c.fees.currency,
          },
        };

        if (c.seats && !isNaN(c.seats)) courseData.seats = Number(c.seats);

        const validExams = c.examsAccepted
          .filter((exam) => exam.trim())
          .map((exam) => exam.trim());

        if (validExams.length > 0) courseData.examsAccepted = validExams;

        return courseData;
      });

      console.log("Payload:", JSON.stringify(payload, null, 2));

      const res = await fetch("/api/college", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Failed: ${res.status}`);

      alert("College added successfully!");
      setForm({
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
        placement: { averagePackage: "", highestPackage: "", placementPercentage: "" },
        images: [{ url: "", caption: "" }],
        courses: [{ ...emptyCourse, examsAccepted: [""] }],
      });
      fetchColleges();
    } catch (err) {
      console.error("Error:", err);
      alert(`Error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    if (confirm("Reset form? All data will be lost.")) {
      setForm({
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
        placement: { averagePackage: "", highestPackage: "", placementPercentage: "" },
        images: [{ url: "", caption: "" }],
        courses: [{ ...emptyCourse, examsAccepted: [""] }],
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SideBar />
      <main className="flex-1 p-4 md:p-6 space-y-8 overflow-y-auto">
        <section className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">All Colleges</h1>
            <button onClick={fetchColleges} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Refresh
            </button>
          </div>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600">Loading...</p>
            </div>
          ) : colleges.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No colleges found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-3 text-left font-semibold">Name</th>
                    <th className="border p-3 text-left font-semibold">Code</th>
                    <th className="border p-3 text-left font-semibold">Category</th>
                    <th className="border p-3 text-left font-semibold">City</th>
                    <th className="border p-3 text-left font-semibold">Year</th>
                    <th className="border p-3 text-left font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {colleges.map((c) => (
                    <tr key={c._id} className="hover:bg-gray-50">
                      <td className="border p-3">{c.name}</td>
                      <td className="border p-3 font-mono">{c.code}</td>
                      <td className="border p-3">{c.collegeCategory}</td>
                      <td className="border p-3">{c.city}</td>
                      <td className="border p-3">{c.establishedYear}</td>
                      <td className="border p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${c.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Add New College</h2>
            <button type="button" onClick={resetForm} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              Reset
            </button>
          </div>

          <section className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">College Name <span className="text-red-500">*</span></label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="College name" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Code <span className="text-red-500">*</span></label>
                <input name="code" value={form.code} onChange={handleChange} placeholder="COLLEGE001" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select name="collegeCategory" value={form.collegeCategory} onChange={handleChange} className="w-full border rounded-lg p-3">
                  {["Management", "Engineering", "Medical", "Dental", "Pharmacy", "Law", "Architecture", "Arts", "Computer Application", "Other"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email <span className="text-red-500">*</span></label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@college.com" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone <span className="text-red-500">*</span></label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="10-digit number" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address <span className="text-red-500">*</span></label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="Full address" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">City <span className="text-red-500">*</span></label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">State <span className="text-red-500">*</span></label>
                <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Country</label>
                <input name="country" value={form.country} onChange={handleChange} placeholder="Country" className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Established Year <span className="text-red-500">*</span></label>
                <input name="establishedYear" type="number" value={form.establishedYear} onChange={handleChange} placeholder="2000" className="w-full border rounded-lg p-3" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Website</label>
                <input name="website" value={form.website} onChange={handleChange} placeholder="https://..." className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Accreditation</label>
                <input name="accreditation" value={form.accreditation} onChange={handleChange} placeholder="NAAC A+" className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Logo URL</label>
                <input name="logo" value={form.logo} onChange={handleChange} placeholder="https://..." className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Rating (0-5)</label>
                <input name="rating" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={handleChange} className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full border rounded-lg p-3">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows="3" className="w-full border rounded-lg p-3" />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Placement (Optional)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Avg Package (LPA)</label>
                <input name="averagePackage" type="number" step="0.01" value={form.placement.averagePackage} onChange={handlePlacement} className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Highest Package (LPA)</label>
                <input name="highestPackage" type="number" step="0.01" value={form.placement.highestPackage} onChange={handlePlacement} className="w-full border rounded-lg p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Placement %</label>
                <input name="placementPercentage" type="number" step="0.01" min="0" max="100" value={form.placement.placementPercentage} onChange={handlePlacement} className="w-full border rounded-lg p-3" />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex justify-between">
              <h3 className="text-lg font-semibold">Images (Optional)</h3>
              <button type="button" onClick={addImage} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">+ Add</button>
            </div>
            {form.images.map((img, i) => (
              <div key={i} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <h4 className="font-medium">Image {i + 1}</h4>
                  {form.images.length > 1 && (
                    <button type="button" onClick={() => removeImage(i)} className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm">Remove</button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input placeholder="Image URL" value={img.url} onChange={(e) => handleImage(i, "url", e.target.value)} className="w-full border rounded-lg p-3" />
                  <input placeholder="Caption" value={img.caption} onChange={(e) => handleImage(i, "caption", e.target.value)} className="w-full border rounded-lg p-3" />
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-6">
            <div className="flex justify-between">
              <h3 className="text-lg font-semibold">Courses</h3>
              <button type="button" onClick={addCourse} className="px-4 py-2 bg-green-100 text-green-700 rounded-lg">+ Add Course</button>
            </div>
            {form.courses.map((course, i) => (
              <div key={i} className="border rounded-lg p-6 space-y-6">
                <div className="flex justify-between">
                  <h4 className="text-lg font-semibold">Course {i + 1}</h4>
                  {form.courses.length > 1 && (
                    <button type="button" onClick={() => removeCourse(i)} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg">Remove</button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Course Name <span className="text-red-500">*</span></label>
                    <input placeholder="Computer Science" value={course.course} onChange={(e) => handleCourse(i, "course", e.target.value)} className="w-full border rounded-lg p-3" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Level</label>
                    <select value={course.level} onChange={(e) => handleCourse(i, "level", e.target.value)} className="w-full border rounded-lg p-3">
                      <option value="UG">UG</option>
                      <option value="PG">PG</option>
                      <option value="Diploma">Diploma</option>
                      <option value="PhD">PhD</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Duration <span className="text-red-500">*</span></label>
                    <input placeholder="4 Years" value={course.duration} onChange={(e) => handleCourse(i, "duration", e.target.value)} className="w-full border rounded-lg p-3" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Seats</label>
                    <input type="number" placeholder="120" value={course.seats} onChange={(e) => handleCourse(i, "seats", e.target.value)} className="w-full border rounded-lg p-3" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Tuition Fee <span className="text-red-500">*</span></label>
                    <input type="number" placeholder="150000" value={course.fees.tuitionFee} onChange={(e) => handleFees(i, "tuitionFee", e.target.value)} className="w-full border rounded-lg p-3" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Other Fees</label>
                    <input type="number" placeholder="25000" value={course.fees.otherFee} onChange={(e) => handleFees(i, "otherFee", e.target.value)} className="w-full border rounded-lg p-3" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Currency</label>
                    <select value={course.fees.currency} onChange={(e) => handleFees(i, "currency", e.target.value)} className="w-full border rounded-lg p-3">
                      <option value="INR">INR</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <label className="block text-sm font-medium">Exams (Optional)</label>
                    <button type="button" onClick={() => addExam(i)} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">+ Add</button>
                  </div>
                  {course.examsAccepted.map((exam, j) => (
                    <div key={j} className="flex gap-3">
                      <input placeholder="JEE Main, NEET, etc." value={exam} onChange={(e) => handleExam(i, j, e.target.value)} className="flex-1 border rounded-lg p-3" />
                      {course.examsAccepted.length > 1 && (
                        <button type="button" onClick={() => removeExam(i, j)} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg">Remove</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <div className="pt-6 border-t">
            <button type="submit" disabled={submitting} className={`w-full py-3 px-4 rounded-lg font-medium text-white ${submitting ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}>
              {submitting ? 'Saving...' : 'Save College'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CollegeAdminPage;