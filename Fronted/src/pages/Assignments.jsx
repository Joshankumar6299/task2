import React from "react";
import { useParams } from "react-router-dom";
import { fetchAssignments, acknowledgeAssignment, createAssignment, updateAssignment, deleteAssignment } from "../utils/api";
import { getCurrentUser } from "../utils/auth";
import AssignmentCard from "../components/AssignmentCard";

export default function Assignments() {
  const { courseId } = useParams();
  const [assignments, setAssignments] = React.useState([]);
  const [newA, setNewA] = React.useState({ title: "", description: "", deadline: "", submissionType: "individual" });
  const [showCreate, setShowCreate] = React.useState(false);
  const [editA, setEditA] = React.useState(null);
  const [showEdit, setShowEdit] = React.useState(false);
  const user = getCurrentUser();

  React.useEffect(() => { fetchAssignments(courseId).then(setAssignments); }, [courseId]);

  const handleAck = async (id) => {
    const res = await acknowledgeAssignment(courseId, id, user);
    if (res.success) setAssignments((prev) => prev.map((a) => (a.id === id ? res.assignment : a)));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    createAssignment(courseId, newA).then((res) => {
      if (res.success) setAssignments((prev) => [res.assignment, ...prev]);
      setShowCreate(false);
      setNewA({ title: "", description: "", deadline: "", submissionType: "individual" });
    });
  };

  const startEdit = (assignment) => {
    setEditA({ ...assignment });
    setShowEdit(true);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    updateAssignment(courseId, editA.id, {
      title: editA.title,
      description: editA.description,
      deadline: editA.deadline,
      submissionType: editA.submissionType,
    }).then((res) => {
      if (res.success) setAssignments((prev) => prev.map((a) => (a.id === editA.id ? res.assignment : a)));
      setShowEdit(false);
      setEditA(null);
    });
  };

  const handleDelete = (id) => {
    deleteAssignment(courseId, id).then((res) => {
      if (res.success) setAssignments((prev) => prev.filter((a) => a.id !== id));
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Assignments</h2>
        {user.role === "professor" && (
          <button onClick={() => setShowCreate(true)} className="px-3 py-1 bg-indigo-600 text-white rounded">+ Create</button>
        )}
      </div>

      {showCreate && user.role === "professor" && (
        <form onSubmit={handleCreate} className="mb-6 bg-white p-4 rounded shadow grid gap-3">
          <input placeholder="Title" required value={newA.title} onChange={(e) => setNewA({ ...newA, title: e.target.value })} className="px-3 py-2 border rounded" />
          <textarea placeholder="Description" required value={newA.description} onChange={(e) => setNewA({ ...newA, description: e.target.value })} className="px-3 py-2 border rounded" />
          <input type="datetime-local" required value={newA.deadline} onChange={(e) => setNewA({ ...newA, deadline: e.target.value })} className="px-3 py-2 border rounded" />
          <select value={newA.submissionType} onChange={(e) => setNewA({ ...newA, submissionType: e.target.value })} className="px-3 py-2 border rounded">
            <option value="individual">Individual</option>
            <option value="group">Group</option>
          </select>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
            <button type="button" onClick={() => setShowCreate(false)} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
          </div>
        </form>
      )}

      {showEdit && user.role === "professor" && editA && (
        <form onSubmit={handleEdit} className="mb-6 bg-white p-4 rounded shadow grid gap-3">
          <input placeholder="Title" required value={editA.title} onChange={(e) => setEditA({ ...editA, title: e.target.value })} className="px-3 py-2 border rounded" />
          <textarea placeholder="Description" required value={editA.description} onChange={(e) => setEditA({ ...editA, description: e.target.value })} className="px-3 py-2 border rounded" />
          <input type="datetime-local" required value={editA.deadline} onChange={(e) => setEditA({ ...editA, deadline: e.target.value })} className="px-3 py-2 border rounded" />
          <select value={editA.submissionType} onChange={(e) => setEditA({ ...editA, submissionType: e.target.value })} className="px-3 py-2 border rounded">
            <option value="individual">Individual</option>
            <option value="group">Group</option>
          </select>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-indigo-600 text-white rounded">Update</button>
            <button type="button" onClick={() => { setShowEdit(false); setEditA(null); }} className="px-3 py-1 bg-gray-100 rounded">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-4">
        {assignments.length === 0 && <div className="text-gray-500">No assignments yet.</div>}
        {assignments.map((a) => (
          <AssignmentCard key={a.id} assignment={a} user={user} onAcknowledge={handleAck} onEdit={() => startEdit(a)} onDelete={() => handleDelete(a.id)} />
        ))}
      </div>
    </div>
  );
}
