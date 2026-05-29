import React, { useEffect, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'studentDBRecords';
const initialStudents = [
  {
    id: 1,
    name: 'Aisha Khan',
    vtuNumber: '1CR20CS001',
    branch: 'Computer Science',
    hallticket: 'HT2023001',
    semesterResults: [
      { sem: 1, sgpa: 8.6, internal: 92, attendance: 96, courses: [{ courseCode: 'CS101', courseName: 'Programming I' }] },
      { sem: 2, sgpa: 8.8, internal: 94, attendance: 97, courses: [{ courseCode: 'CS102', courseName: 'Data Structures' }] },
      { sem: 3, sgpa: 8.9, internal: 90, attendance: 95, courses: [{ courseCode: 'CS201', courseName: 'Algorithms' }] },
      { sem: 4, sgpa: 9.0, internal: 95, attendance: 98, courses: [{ courseCode: 'CS202', courseName: 'Database Systems' }] },
      { sem: 5, sgpa: 8.7, internal: 91, attendance: 94, courses: [{ courseCode: 'CS301', courseName: 'Operating Systems' }] },
      { sem: 6, sgpa: 8.4, internal: 89, attendance: 93, courses: [{ courseCode: 'CS302', courseName: 'Computer Networks' }] },
      { sem: 7, sgpa: 9.1, internal: 96, attendance: 99, courses: [{ courseCode: 'CS401', courseName: 'Software Engineering' }] },
      { sem: 8, sgpa: 9.2, internal: 97, attendance: 99, courses: [{ courseCode: 'CS402', courseName: 'Project Work' }] },
    ],
  },
  {
    id: 2,
    name: 'Ravi Patel',
    vtuNumber: '1CR20ME002',
    branch: 'Mechanical',
    hallticket: 'HT2023002',
    semesterResults: [
      { sem: 1, sgpa: 7.8, internal: 88, attendance: 92, courses: [{ courseCode: 'ME101', courseName: 'Engineering Mechanics' }] },
      { sem: 2, sgpa: 8.0, internal: 90, attendance: 94, courses: [{ courseCode: 'ME102', courseName: 'Thermodynamics' }] },
      { sem: 3, sgpa: 8.1, internal: 91, attendance: 95, courses: [{ courseCode: 'ME201', courseName: 'Fluid Mechanics' }] },
      { sem: 4, sgpa: 8.2, internal: 92, attendance: 95, courses: [{ courseCode: 'ME202', courseName: 'Machine Design' }] },
      { sem: 5, sgpa: 8.4, internal: 93, attendance: 96, courses: [{ courseCode: 'ME301', courseName: 'Heat Transfer' }] },
      { sem: 6, sgpa: 8.3, internal: 91, attendance: 94, courses: [{ courseCode: 'ME302', courseName: 'Manufacturing Technology' }] },
      { sem: 7, sgpa: 8.5, internal: 92, attendance: 95, courses: [{ courseCode: 'ME401', courseName: 'CAD/CAM' }] },
      { sem: 8, sgpa: 8.6, internal: 94, attendance: 96, courses: [{ courseCode: 'ME402', courseName: 'Project Work' }] },
    ],
  },
];

const emptySemester = Array.from({ length: 8 }, (_, index) => ({
  sem: index + 1,
  sgpa: '',
  internal: '',
  attendance: '',
  courses: [{ courseCode: '', courseName: '' }],
}));

function App() {
  const [students, setStudents] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialStudents;
  });
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [activeSection, setActiveSection] = useState('semester');
  const [form, setForm] = useState({
    name: '',
    vtuNumber: '',
    branch: '',
    hallticket: '',
    semesterResults: emptySemester,
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.branch.toLowerCase().includes(search.toLowerCase()) ||
    student.vtuNumber.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => {
    setActiveSection('personal');
    setForm({
      name: '',
      vtuNumber: '',
      branch: '',
      hallticket: '',
      semesterResults: emptySemester,
    });
  };

  const getAverage = (student) => {
    const validSgpa = student.semesterResults.filter((s) => s.sgpa !== '').map((s) => Number(s.sgpa));
    return validSgpa.length ? (validSgpa.reduce((sum, value) => sum + value, 0) / validSgpa.length).toFixed(2) : '0.00';
  };

  const getAttendance = (student) => {
    const validAttendance = student.semesterResults.filter((s) => s.attendance !== '').map((s) => Number(s.attendance));
    return validAttendance.length ? `${(validAttendance.reduce((sum, value) => sum + value, 0) / validAttendance.length).toFixed(0)}%` : '0%';
  };

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSemesterChange = (index, field, value) => {
    setForm((prev) => {
      const updated = prev.semesterResults.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      );
      return { ...prev, semesterResults: updated };
    });
  };

  const addCourse = (semesterIndex) => {
    setForm((prev) => {
      const updated = prev.semesterResults.map((item, idx) =>
        idx === semesterIndex ? { ...item, courses: [...item.courses, { courseCode: '', courseName: '' }] } : item
      );
      return { ...prev, semesterResults: updated };
    });
  };

  const removeCourse = (semesterIndex, courseIndex) => {
    setForm((prev) => {
      const updated = prev.semesterResults.map((item, idx) => {
        if (idx !== semesterIndex) return item;
        const courses = item.courses.filter((_, i) => i !== courseIndex);
        return { ...item, courses: courses.length ? courses : [{ courseCode: '', courseName: '' }] };
      });
      return { ...prev, semesterResults: updated };
    });
  };

  const handleCourseChange = (semesterIndex, courseIndex, field, value) => {
    setForm((prev) => {
      const updated = prev.semesterResults.map((item, idx) => {
        if (idx !== semesterIndex) return item;
        const courses = item.courses.map((c, i) => (i === courseIndex ? { ...c, [field]: value } : c));
        return { ...item, courses };
      });
      return { ...prev, semesterResults: updated };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.vtuNumber.trim() || !form.branch.trim() || !form.hallticket.trim()) {
      return;
    }

    const normalized = {
      ...form,
      name: form.name.trim(),
      vtuNumber: form.vtuNumber.trim(),
      branch: form.branch.trim(),
      hallticket: form.hallticket.trim(),
      semesterResults: form.semesterResults.map((semester) => ({
        ...semester,
        sgpa: semester.sgpa === '' ? '' : Number(semester.sgpa),
        internal: semester.internal === '' ? '' : Number(semester.internal),
        attendance: semester.attendance === '' ? '' : Number(semester.attendance),
        courses: (semester.courses || []).map((c) => ({
          courseCode: c.courseCode ? c.courseCode.trim() : '',
          courseName: c.courseName ? c.courseName.trim() : '',
        })),
      })),
    };

    if (editingId !== null) {
      setStudents((prev) => prev.map((student) => (student.id === editingId ? { ...student, ...normalized } : student)));
      setEditingId(null);
    } else {
      const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
      setStudents((prev) => [{ id: nextId, ...normalized }, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setExpandedId(student.id);
    setForm({
      name: student.name,
      vtuNumber: student.vtuNumber,
      branch: student.branch,
      hallticket: student.hallticket,
      semesterResults: student.semesterResults.map((semester) => ({
        ...semester,
        courses: (semester.courses || [{ courseCode: '', courseName: '' }]).map((c) => ({
          courseCode: c.courseCode || '',
          courseName: c.courseName || '',
        })),
      })),
    });
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (editingId === id) {
      setEditingId(null);
      resetForm();
    }
    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  const toggleExpand = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div className="App">
      <div className="container">
        <header className="hero">
          <div>
            <p className="eyebrow">VTU Student Records</p>
            <h1>Complete Student Database Dashboard</h1>
            <p>Track VTU details, branch, hall ticket, semester results, internal marks, and attendance for all students.</p>
          </div>
          <div className="hero-card">
            <span>Total Records</span>
            <strong>{students.length}</strong>
          </div>
        </header>

        <section className="grid-panel">
          <article className="card form-card">
            <div className="card-header">
              <h2>{editingId !== null ? 'Edit Student Profile' : 'Add New Student'}</h2>
              <p>Use detailed fields for VTU, branch, hall ticket and semester results.</p>
            </div>
            <form onSubmit={handleSubmit} className="student-form">
              <div className="entity-card">
                <div className="entity-header">
                  <h3>Personal Details</h3>
                  <p>Fill in student name, VTU number, branch, and hallticket details first.</p>
                </div>
                <div className="form-grid">
                  <label>
                    Student Name
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
                  </label>
                  <label>
                    VTU Number
                    <input name="vtuNumber" value={form.vtuNumber} onChange={handleChange} placeholder="1CR20CS001" />
                  </label>
                  <label>
                    Branch
                    <input name="branch" value={form.branch} onChange={handleChange} placeholder="Computer Science" />
                  </label>
                  <label>
                    Hall Ticket
                    <input name="hallticket" value={form.hallticket} onChange={handleChange} placeholder="HT2023001" />
                  </label>
                </div>
              </div>

              <div className="toggle-buttons">
                <button
                  type="button"
                  className={`toggle-button ${activeSection === 'semester' ? 'active' : ''}`}
                  onClick={() => setActiveSection('semester')}
                >
                  Semester Results
                </button>
                <button
                  type="button"
                  className={`toggle-button ${activeSection === 'internal' ? 'active' : ''}`}
                  onClick={() => setActiveSection('internal')}
                >
                  Internal Marks
                </button>
                <button
                  type="button"
                  className={`toggle-button ${activeSection === 'attendance' ? 'active' : ''}`}
                  onClick={() => setActiveSection('attendance')}
                >
                  Attendance
                </button>
                <button
                  type="button"
                  className={`toggle-button ${activeSection === 'course' ? 'active' : ''}`}
                  onClick={() => setActiveSection('course')}
                >
                  Course Details
                </button>
              </div>

              {activeSection === 'semester' && (
                <div className="entity-card">
                  <div className="entity-header">
                    <h3>Semester Results</h3>
                    <p>Record SGPA for all 8 semesters.</p>
                  </div>
                  {form.semesterResults.map((semester, index) => (
                    <div key={semester.sem} className="semester-row">
                      <span>Sem {semester.sem}</span>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.01"
                        placeholder="SGPA"
                        value={semester.sgpa}
                        onChange={(e) => handleSemesterChange(index, 'sgpa', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'internal' && (
                <div className="entity-card">
                  <div className="entity-header">
                    <h3>Internal Marks</h3>
                    <p>Enter internal marks for each semester separately.</p>
                  </div>
                  {form.semesterResults.map((semester, index) => (
                    <div key={semester.sem} className="semester-row internal-row">
                      <span>Sem {semester.sem}</span>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Internal marks"
                        value={semester.internal}
                        onChange={(e) => handleSemesterChange(index, 'internal', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'attendance' && (
                <div className="entity-card">
                  <div className="entity-header">
                    <h3>Attendance</h3>
                    <p>Enter attendance percentage for each semester in one block.</p>
                  </div>
                  {form.semesterResults.map((semester, index) => (
                    <div key={semester.sem} className="semester-row attendance-row">
                      <span>Sem {semester.sem}</span>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Attendance %"
                        value={semester.attendance}
                        onChange={(e) => handleSemesterChange(index, 'attendance', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'course' && (
                <div className="entity-card">
                  <div className="entity-header">
                    <h3>Course Details</h3>
                    <p>Enter course code and course name for each semester.</p>
                  </div>
                      {form.semesterResults.map((semester, index) => (
                        <div key={semester.sem} className="semester-row course-row">
                          <div className="course-sem-label">Sem {semester.sem}</div>
                          <div className="course-list">
                            {(semester.courses || []).map((course, ci) => (
                              <div className="course-item" key={ci}>
                                <input
                                  placeholder="Course Code"
                                  value={course.courseCode}
                                  onChange={(e) => handleCourseChange(index, ci, 'courseCode', e.target.value)}
                                />
                                <input
                                  placeholder="Course Name"
                                  value={course.courseName}
                                  onChange={(e) => handleCourseChange(index, ci, 'courseName', e.target.value)}
                                />
                                <button type="button" className="small-button" onClick={() => removeCourse(index, ci)}>Remove</button>
                              </div>
                            ))}
                            <div className="course-controls">
                              <button type="button" className="small-button" onClick={() => addCourse(index)}>Add Course</button>
                            </div>
                          </div>
                        </div>
                      ))}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="primary-button">
                  {editingId !== null ? 'Update Student' : 'Add Student'}
                </button>
                <button type="button" className="secondary-button" onClick={() => { resetForm(); setEditingId(null); }}>
                  Reset Form
                </button>
              </div>
            </form>
          </article>

          <article className="card table-card">
            <div className="table-header">
              <div>
                <h2>Students</h2>
                <p>Search by name, branch, or VTU number.</p>
              </div>
              <label className="search-field">
                <span>Search</span>
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students" />
              </label>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>VTU</th>
                    <th>Branch</th>
                    <th>Hall Ticket</th>
                    <th>Avg SGPA</th>
                    <th>Avg Attendance</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <React.Fragment key={student.id}>
                        <tr className={expandedId === student.id ? 'expanded-row' : ''}>
                          <td>{student.name}</td>
                          <td>{student.vtuNumber}</td>
                          <td>{student.branch}</td>
                          <td>{student.hallticket}</td>
                          <td>{getAverage(student)}</td>
                          <td>{getAttendance(student)}</td>
                          <td className="actions-column">
                            <button className="action-button detail" type="button" onClick={() => toggleExpand(student.id)}>
                              {expandedId === student.id ? 'Hide' : 'View'}
                            </button>
                            <button className="action-button edit" type="button" onClick={() => handleEdit(student)}>
                              Edit
                            </button>
                            <button className="action-button delete" type="button" onClick={() => handleDelete(student.id)}>
                              Delete
                            </button>
                          </td>
                        </tr>
                        {expandedId === student.id && (
                          <tr className="details-row">
                            <td colSpan="7">
                              <div className="details-panel">
                                <div className="details-summary">
                                  <div>
                                    <span>Branch</span>
                                    <strong>{student.branch}</strong>
                                  </div>
                                  <div>
                                    <span>Hall Ticket</span>
                                    <strong>{student.hallticket}</strong>
                                  </div>
                                  <div>
                                    <span>VTU Number</span>
                                    <strong>{student.vtuNumber}</strong>
                                  </div>
                                </div>
                                <div className="details-block">
                                  <div className="details-card">
                                    <h4>Semester Results</h4>
                                    <div className="semester-table-wrapper">
                                      <table className="semester-table">
                                        <thead>
                                          <tr>
                                            <th>Semester</th>
                                            <th>SGPA</th>
                                            <th>Internal</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {student.semesterResults.map((semester) => (
                                            <tr key={semester.sem}>
                                              <td>{semester.sem}</td>
                                              <td>{semester.sgpa || '-'}</td>
                                              <td>{semester.internal || '-'}</td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>

                                  <div className="details-card">
                                    <h4>Attendance</h4>
                                    <div className="semester-table-wrapper">
                                      <table className="semester-table">
                                        <thead>
                                          <tr>
                                            <th>Semester</th>
                                            <th>Attendance</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {student.semesterResults.map((semester) => (
                                            <tr key={semester.sem}>
                                              <td>{semester.sem}</td>
                                              <td>{semester.attendance !== '' ? `${semester.attendance}%` : '-'}</td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>

                                  <div className="details-card">
                                    <h4>Course Details</h4>
                                    <div className="semester-table-wrapper">
                                      <table className="semester-table">
                                        <thead>
                                          <tr>
                                            <th>Semester</th>
                                            <th>Course Code</th>
                                            <th>Course Name</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {student.semesterResults.map((semester) => (
                                            (semester.courses && semester.courses.length) ? (
                                              semester.courses.map((c, ci) => (
                                                <tr key={`${semester.sem}-${ci}`}>
                                                  <td>{semester.sem}</td>
                                                  <td>{c.courseCode || '-'}</td>
                                                  <td>{c.courseName || '-'}</td>
                                                </tr>
                                              ))
                                            ) : (
                                              <tr key={semester.sem}>
                                                <td>{semester.sem}</td>
                                                <td colSpan="2">-</td>
                                              </tr>
                                            )
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        No students match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

export default App;
