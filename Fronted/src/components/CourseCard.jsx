import React from "react";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm hover:shadow-md transition">
      <h3 className="font-semibold">{course.title}</h3>
      <p className="text-sm text-gray-500">{course.semester}</p>
      <div className="mt-3">
        <Link to={`/course/${course.id}`} className="text-sm text-indigo-600">View Assignments →</Link>
      </div>
    </div>
  );
}
