// simple mock API (no backend required)
const mockCourses = [
    { id: 'c1', title: 'Computer Science 101', semester: 'Fall 2025' },
    { id: 'c2', title: 'Mathematics I', semester: 'Fall 2025' },
  ];
  
  const mockAssignments = {
    c1: [
      { id: 'a1', title: 'Assignment 1', description: 'Intro to Algorithms', deadline: '2025-11-10T23:59', submissionType: 'individual', acknowledged: {} },
      { id: 'a2', title: 'Group Project', description: 'Build a small web app', deadline: '2025-12-01T23:59', submissionType: 'group', acknowledged: {} },
    ],
    c2: [
      { id: 'a3', title: 'Problem Set 1', description: 'Calculus problems', deadline: '2025-11-15T23:59', submissionType: 'individual', acknowledged: {} },
    ],
  };
  
  export const fetchCourses = () => Promise.resolve(mockCourses);
  
  export const createCourse = ({ title, semester }) => {
    const newCourse = { id: 'c' + Math.floor(Math.random() * 10000), title, semester };
    mockCourses.push(newCourse);
    return Promise.resolve({ success: true, course: newCourse });
  };

  export const updateCourse = (courseId, updates) => {
    const idx = mockCourses.findIndex(c => c.id === courseId);
    if (idx === -1) return Promise.resolve({ success: false });
    const updated = { ...mockCourses[idx], ...updates };
    mockCourses[idx] = updated;
    return Promise.resolve({ success: true, course: updated });
  };

  export const deleteCourse = (courseId) => {
    const before = mockCourses.length;
    for (let i = mockCourses.length - 1; i >= 0; i--) {
      if (mockCourses[i].id === courseId) mockCourses.splice(i, 1);
    }
    return Promise.resolve({ success: true, removed: before !== mockCourses.length });
  };
  
  export const fetchAssignments = (courseId) => Promise.resolve(mockAssignments[courseId] || []);
  
  export const acknowledgeAssignment = (courseId, assignmentId, user) => {
    const item = (mockAssignments[courseId] || []).find(a => a.id === assignmentId);
    if (!item) return Promise.resolve({ success: false });
    item.acknowledged[user.id] = { name: user.name, ts: new Date().toISOString() };
    return Promise.resolve({ success: true, assignment: item });
  };
  
  export const createAssignment = (courseId, payload) => {
    const newAssignment = { id: 'a' + Math.floor(Math.random() * 10000), ...payload, acknowledged: {} };
    mockAssignments[courseId] = [...(mockAssignments[courseId] || []), newAssignment];
    return Promise.resolve({ success: true, assignment: newAssignment });
  };
  
  export const updateAssignment = (courseId, assignmentId, updates) => {
    const list = mockAssignments[courseId] || [];
    const idx = list.findIndex(a => a.id === assignmentId);
    if (idx === -1) return Promise.resolve({ success: false });
    const updated = { ...list[idx], ...updates };
    list[idx] = updated;
    mockAssignments[courseId] = list;
    return Promise.resolve({ success: true, assignment: updated });
  };
  
  export const deleteAssignment = (courseId, assignmentId) => {
    const list = mockAssignments[courseId] || [];
    const next = list.filter(a => a.id !== assignmentId);
    mockAssignments[courseId] = next;
    return Promise.resolve({ success: true });
  };
  