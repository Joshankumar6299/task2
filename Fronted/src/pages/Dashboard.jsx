import React from "react";
import { fetchCourses, createCourse, updateCourse, deleteCourse } from "../utils/api";
import { getCurrentUser } from "../utils/auth";
import CourseCard from "../components/CourseCard";

export default function Dashboard() {
  const [courses, setCourses] = React.useState([]);
  const [showCreate, setShowCreate] = React.useState(false);
  const [newCourse, setNewCourse] = React.useState({ title: "", semester: "" });
  const [showEdit, setShowEdit] = React.useState(false);
  const [editCourse, setEditCourse] = React.useState(null);
  const user = getCurrentUser();

  React.useEffect(() => { fetchCourses().then(setCourses); }, []);

  const handleCreateCourse = (e) => {
    e.preventDefault();
    createCourse(newCourse).then((res) => {
      if (res.success) setCourses((prev) => [res.course, ...prev]);
      setShowCreate(false);
      setNewCourse({ title: "", semester: "" });
    });
  };

  const startEditCourse = (course) => {
    setEditCourse({ ...course });
    setShowEdit(true);
  };

  const handleEditCourse = (e) => {
    e.preventDefault();
    updateCourse(editCourse.id, { title: editCourse.title, semester: editCourse.semester }).then((res) => {
      if (res.success) setCourses((prev) => prev.map((c) => (c.id === editCourse.id ? res.course : c)));
      setShowEdit(false);
      setEditCourse(null);
    });
  };

  const handleDeleteCourse = (id) => {
    deleteCourse(id).then((res) => {
      if (res.success) setCourses((prev) => prev.filter((c) => c.id !== id));
    });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-sm text-gray-600 capitalize">Role: {user.role}</p>
      </div>

      {user.role === "professor" && (
        <div className="mb-6 flex justify-end">
          <button onClick={() => setShowCreate(true)} className="px-3 py-1 bg-indigo-600 text-white rounded">+ Add Subject</button>
        </div>
      )}

      {showCreate && user.role === "professor" && (
        <form onSubmit={handleCreateCourse} className="mb-6 bg-white p-4 rounded shadow grid gap-3 max-w-lg">
          <input placeholder="Subject Title" required value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="px-3 py-2 border rounded" />
          <input placeholder="Semester (e.g., Fall 2025)" required value={newCourse.semester} onChange={(e) => setNewCourse({ ...newCourse, semester: e.target.value })} className="px-3 py-2 border rounded" />
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
            <button type="button" onClick={() => setShowCreate(false)} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
          </div>
        </form>
      )}

      {showEdit && user.role === "professor" && editCourse && (
        <form onSubmit={handleEditCourse} className="mb-6 bg-white p-4 rounded shadow grid gap-3 max-w-lg">
          <input placeholder="Subject Title" required value={editCourse.title} onChange={(e) => setEditCourse({ ...editCourse, title: e.target.value })} className="px-3 py-2 border rounded" />
          <input placeholder="Semester" required value={editCourse.semester} onChange={(e) => setEditCourse({ ...editCourse, semester: e.target.value })} className="px-3 py-2 border rounded" />
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-indigo-600 text-white rounded">Update</button>
            <button type="button" onClick={() => { setShowEdit(false); setEditCourse(null); }} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {courses.map((course) => (
          <div key={course.id}>
            <CourseCard course={course} />
            {user.role === "professor" && (
              <div className="mt-2 flex gap-2">
                <button onClick={() => startEditCourse(course)} className="text-sm bg-yellow-50 text-yellow-700 px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDeleteCourse(course.id)} className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded">Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
