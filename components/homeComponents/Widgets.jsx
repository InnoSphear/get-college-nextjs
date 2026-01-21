import Link from "next/link"
import React from "react"
import {
  FileSearchCorner,
  FileUser,
  BookOpenCheck,
  Newspaper,
  PencilLine,
  Plane,
} from "lucide-react"

const Widgets = () => {
  const widgets = [
    {
      title: "Find Colleges",
      href: "/colleges",
      icon: FileSearchCorner,
    },
    {
      title: "Get Admission",
      href: "/admission",
      icon: FileUser,
    },
    {
      title: "Explore Exams",
      href: "/exams",
      icon: BookOpenCheck,
    },
    {
      title: "Latest News",
      href: "/news",
      icon: Newspaper,
    },
    {
      title: "Write a Review",
      href: "/reviews/write",
      icon: PencilLine,
    },
    {
      title: "Study Abroad",
      href: "/study-abroad",
      icon: Plane,
    },
  ]

  return (
    <div className="bg-[#f5f8fa] px-4 md:px-20 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {widgets.map((item, index) => {
          const Icon = item.icon
          return (
            <Link
              key={index}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="p-3 rounded-full bg-blue-50 group-hover:bg-blue-600 transition">
                <Icon className="w-6 h-6 text-blue-600 group-hover:text-white" />
              </div>

              <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-700 text-center">
                {item.title}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default Widgets
