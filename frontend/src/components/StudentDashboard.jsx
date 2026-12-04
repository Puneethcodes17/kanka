import { useState } from 'react';
import {
  GraduationCap,
  LogOut,
  Award,
  CheckCircle2,
  BookOpen,
  CreditCard,
  Mail,
  Phone,
  MapPin,
  UserCheck,
  Bell,
  Pencil,
  Save,
  X,
  Building,
} from 'lucide-react';
import { studentApi } from '../services/api';

export default function StudentDashboard({ student, notices, onLogout, onStudentUpdated }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [formData, setFormData] = useState({
    phone: student.phone || '',
    address: student.address || '',
    guardianName: student.guardianName || '',
    hostelStatus: student.hostelStatus || 'Day Scholar',
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await studentApi.updateProfile(formData);
      onStudentUpdated(res.student);
      setEditing(false);
      setStatusMsg('Contact information updated in MongoDB.');
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  const initials = student.fullName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="dashboard-shell">
      {/* Top Navbar */}
      <header className="dash-nav">
        <div className="dash-nav-inner">
          <div className="dash-brand">
            <div className="dash-brand-icon">
              <GraduationCap size={22} />
            </div>
            <div>
              <span className="dash-brand-title">Kanaka Student Portal</span>
              <span className="dash-brand-sub">Academic Information &amp; Records System</span>
            </div>
          </div>

          <div className="dash-nav-actions">
            <div className="id-pill">{student.studentId}</div>
            <button type="button" className="logout-btn" onClick={onLogout}>
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="dash-main">
        {/* Profile Banner */}
        <section className="profile-banner">
          <div className="profile-identity">
            <div className="avatar-circle">{initials}</div>
            <div>
              <div className="profile-badges">
                <span className="badge-gold">{student.program}</span>
                <span className="badge-outline">Batch {student.batch}</span>
                <span className="badge-outline">
                  Semester {student.semester} &bull; Section {student.section}
                </span>
              </div>
              <h1>{student.fullName}</h1>
              <p className="profile-dept">
                {student.department} &bull; Faculty Advisor: <strong>{student.advisor}</strong>
              </p>
            </div>
          </div>

          <div className="profile-meta-right">
            <div className="meta-chip">
              <Mail size={15} />
              <span>{student.email}</span>
            </div>
            <div className="meta-chip">
              <Building size={15} />
              <span>{student.hostelStatus}</span>
            </div>
          </div>
        </section>

        {/* Academic KPI Cards */}
        <section className="kpi-grid">
          <article className="kpi-card">
            <div className="kpi-icon indigo">
              <Award size={20} />
            </div>
            <div>
              <span className="kpi-label">Cumulative GPA</span>
              <strong className="kpi-value">{Number(student.cgpa).toFixed(2)} / 10</strong>
              <span className="kpi-hint">Good Academic Standing</span>
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-icon emerald">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <span className="kpi-label">Overall Attendance</span>
              <strong className="kpi-value">{student.attendancePercentage}%</strong>
              <span className="kpi-hint">Minimum required: 75%</span>
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-icon amber">
              <BookOpen size={20} />
            </div>
            <div>
              <span className="kpi-label">Credits Earned</span>
              <strong className="kpi-value">{student.creditsEarned}</strong>
              <span className="kpi-hint">{student.courses?.length || 0} Active Courses</span>
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-icon slate">
              <CreditCard size={20} />
            </div>
            <div>
              <span className="kpi-label">Tuition &amp; Fee Status</span>
              <strong className="kpi-value">{student.feeStatus}</strong>
              <span className="kpi-hint">2026–27 Semester Verified</span>
            </div>
          </article>
        </section>

        {/* Content Two-Column Grid */}
        <section className="dash-grid">
          {/* Enrolled Courses Table */}
          <div className="panel-card">
            <div className="panel-header">
              <div>
                <h2>Registered Semester Courses</h2>
                <p>Current academic load, faculty instructors, and attendance breakdown</p>
              </div>
              <span className="count-pill">{student.courses?.length || 0} Subjects</span>
            </div>

            <div className="table-wrap">
              <table className="courses-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Course Title</th>
                    <th>Instructor</th>
                    <th>Credits</th>
                    <th>Attendance</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {(student.courses || []).map((course) => (
                    <tr key={course.code}>
                      <td>
                        <span className="course-code">{course.code}</span>
                      </td>
                      <td className="course-title">{course.title}</td>
                      <td>{course.instructor}</td>
                      <td>{course.credits}</td>
                      <td>
                        <div className="attendance-cell">
                          <div className="progress-track">
                            <div
                              className="progress-fill"
                              style={{ width: `${course.attendance}%` }}
                            />
                          </div>
                          <span>{course.attendance}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="grade-badge">{course.grade}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Personal Info & Campus Notices */}
          <div className="right-stack">
            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>Student Contact &amp; Guardian Info</h2>
                  <p>Verified directory record</p>
                </div>
                {!editing ? (
                  <button
                    type="button"
                    className="icon-action-btn"
                    onClick={() => {
                      setEditing(true);
                      setStatusMsg('');
                    }}
                  >
                    <Pencil size={14} />
                    Edit
                  </button>
                ) : (
                  <button
                    type="button"
                    className="icon-action-btn"
                    onClick={() => setEditing(false)}
                  >
                    <X size={14} />
                    Cancel
                  </button>
                )}
              </div>

              {statusMsg && <div className="status-toast">{statusMsg}</div>}

              {!editing ? (
                <div className="info-list">
                  <div className="info-row">
                    <Phone size={16} />
                    <div>
                      <span>Phone Number</span>
                      <strong>{student.phone || 'Not provided'}</strong>
                    </div>
                  </div>
                  <div className="info-row">
                    <UserCheck size={16} />
                    <div>
                      <span>Parent / Guardian</span>
                      <strong>{student.guardianName || 'Not provided'}</strong>
                    </div>
                  </div>
                  <div className="info-row">
                    <Building size={16} />
                    <div>
                      <span>Accommodation</span>
                      <strong>{student.hostelStatus || 'Day Scholar'}</strong>
                    </div>
                  </div>
                  <div className="info-row">
                    <MapPin size={16} />
                    <div>
                      <span>Residential Address</span>
                      <strong>{student.address || 'Not provided'}</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <form className="edit-form" onSubmit={handleSave}>
                  <div className="field-group">
                    <label htmlFor="editPhone">Phone Number</label>
                    <input
                      id="editPhone"
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="editGuardian">Parent / Guardian Name</label>
                    <input
                      id="editGuardian"
                      type="text"
                      value={formData.guardianName}
                      onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="editHostel">Accommodation Status</label>
                    <input
                      id="editHostel"
                      type="text"
                      value={formData.hostelStatus}
                      onChange={(e) => setFormData({ ...formData, hostelStatus: e.target.value })}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="editAddress">Residential Address</label>
                    <textarea
                      id="editAddress"
                      rows={2}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="save-btn" disabled={saving}>
                    <Save size={15} />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              )}
            </div>

            <div className="panel-card">
              <div className="panel-header">
                <div>
                  <h2>Campus Notices</h2>
                  <p>Official circulars &amp; updates</p>
                </div>
                <Bell size={18} className="muted-bell" />
              </div>

              <div className="notices-list">
                {(notices || []).map((notice) => (
                  <article key={notice.id} className="notice-item">
                    <div className="notice-meta">
                      <span className="notice-cat">{notice.category}</span>
                      <span className="notice-date">{notice.date}</span>
                    </div>
                    <h3>{notice.title}</h3>
                    <p>{notice.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
