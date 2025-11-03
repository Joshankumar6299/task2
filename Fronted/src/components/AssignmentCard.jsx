import React from "react";

export default function AssignmentCard({ assignment, onAcknowledge, user, onEdit, onDelete }) {
  const acknowledged = !!assignment.acknowledged[user.id];
  return (
    <div className="bg-white p-4 rounded shadow-sm hover:shadow-md transition">
      <h4 className="font-semibold">{assignment.title}</h4>
      <p className="text-sm text-gray-600">{assignment.description}</p>
      <p className="text-xs text-gray-500 mt-2">Deadline: {new Date(assignment.deadline).toLocaleString()}</p>
      <p className="text-xs text-gray-500">Type: {assignment.submissionType}</p>
      <div className="mt-3 flex justify-between items-center">
        <div className="text-xs text-gray-500">Submissions: {Object.keys(assignment.acknowledged).length}</div>
        <div className="flex gap-2 items-center">
          {user.role === 'student' && (
            acknowledged ? (
              <span className="text-green-600 text-sm">✓ Acknowledged</span>
            ) : (
              <button onClick={() => onAcknowledge(assignment.id)} className="text-sm bg-indigo-50 text-indigo-600 px-3 py-1 rounded">
                Acknowledge
              </button>
            )
          )}
          {user.role === 'professor' && (
            <>
              <button onClick={onEdit} className="text-sm bg-yellow-50 text-yellow-700 px-3 py-1 rounded">Edit</button>
              <button onClick={onDelete} className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded">Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
