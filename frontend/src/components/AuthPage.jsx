import { useState } from 'react';
import {
  GraduationCap,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  CalendarCheck,
  Sparkles,
  Building2,
  Phone,
  Hash,
} from 'lucide-react';
import { authApi } from '../services/api';

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Information Science',
  'Civil Engineering',
];

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration form state
  const [regForm, setRegForm] = useState({
    studentId: '',
    fullName: '',
    email: '',
    department: DEPARTMENTS[0],
    program: 'B.Tech',
    semester: 5,
    phone: '',
    password: '',
  });

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const fillDemoStudent = () => {
    setMode('login');
    setIdentifier('KNK2024CS042');
    setLoginPassword('Student@123');
    setError('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login(identifier, loginPassword);
      onAuthSuccess(data.token, data.student);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.register(regForm);
      onAuthSuccess(data.token, data.student);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      {/* Left Institutional Showcase Panel */}
      <aside className="auth-hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-content">
          <div className="brand-mark">
            <div className="brand-icon">
              <GraduationCap size={26} />
            </div>
            <div>
              <span className="brand-eyebrow">ACADEMIC ERP PORTAL</span>
              <h2 className="brand-name">Kanaka Institute of Technology</h2>
            </div>
          </div>

          <div className="hero-headline-wrap">
            <span className="hero-pill">
              <Sparkles size={14} />
              2026–27 Academic Session Live
            </span>
            <h1 className="hero-title">
              Your complete college identity &amp; academic record in one place.
            </h1>
            <p className="hero-subtitle">
              Access verified semester grades, live subject attendance, faculty advisor details,
              fee status, and official examination notices securely.
            </p>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-icon">
                <BookOpen size={18} />
              </div>
              <div>
                <h3>Grades &amp; Credit Tracker</h3>
                <p>Real-time CGPA, enrolled courses, and department curriculum.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <CalendarCheck size={18} />
              </div>
              <div>
                <h3>Attendance &amp; Exam Notices</h3>
                <p>Subject-wise attendance percentages and hall ticket alerts.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3>Encrypted Student Records</h3>
                <p>JWT-protected sessions backed by MongoDB student profiles.</p>
              </div>
            </div>
          </div>

          <div className="demo-card">
            <div className="demo-card-top">
              <div>
                <span className="demo-label">DEMO STUDENT CREDENTIALS</span>
                <p className="demo-creds">
                  ID: <strong>KNK2024CS042</strong> &bull; Pass: <strong>Student@123</strong>
                </p>
              </div>
              <button type="button" className="demo-fill-btn" onClick={fillDemoStudent}>
                Auto-fill
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Authentication Form Panel */}
      <main className="auth-panel">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('login')}
            >
              Student Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('register')}
            >
              New Registration
            </button>
          </div>

          <div className="auth-header">
            <h2>{mode === 'login' ? 'Welcome back, Scholar' : 'Create Student Account'}</h2>
            <p>
              {mode === 'login'
                ? 'Sign in with your Roll Number or institutional email address.'
                : 'Register your academic profile to access your college dashboard.'}
            </p>
          </div>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <div className="field-group">
                <label htmlFor="identifier">Student ID or College Email</label>
                <div className="input-wrap">
                  <Mail size={17} className="input-icon" />
                  <input
                    id="identifier"
                    type="text"
                    placeholder="e.g. KNK2024CS042 or aarav.sharma@kanaka.edu.in"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="field-group">
                <div className="label-row">
                  <label htmlFor="loginPassword">Password</label>
                  <button
                    type="button"
                    className="inline-link"
                    onClick={fillDemoStudent}
                  >
                    Use demo account
                  </button>
                </div>
                <div className="input-wrap">
                  <Lock size={17} className="input-icon" />
                  <input
                    id="loginPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your portal password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  'Signing into portal...'
                ) : (
                  <>
                    Sign In to Student Portal
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegisterSubmit}>
              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="regStudentId">Roll No / Student ID</label>
                  <div className="input-wrap">
                    <Hash size={17} className="input-icon" />
                    <input
                      id="regStudentId"
                      type="text"
                      placeholder="KNK2024CS088"
                      value={regForm.studentId}
                      onChange={(e) =>
                        setRegForm({ ...regForm, studentId: e.target.value.toUpperCase() })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="regFullName">Full Name</label>
                  <div className="input-wrap">
                    <User size={17} className="input-icon" />
                    <input
                      id="regFullName"
                      type="text"
                      placeholder="Priya Verma"
                      value={regForm.fullName}
                      onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="regEmail">College Email</label>
                <div className="input-wrap">
                  <Mail size={17} className="input-icon" />
                  <input
                    id="regEmail"
                    type="email"
                    placeholder="priya.verma@kanaka.edu.in"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="regDepartment">Department</label>
                  <div className="input-wrap">
                    <Building2 size={17} className="input-icon" />
                    <select
                      id="regDepartment"
                      value={regForm.department}
                      onChange={(e) => setRegForm({ ...regForm, department: e.target.value })}
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="regSemester">Current Semester</label>
                  <div className="input-wrap no-icon">
                    <select
                      id="regSemester"
                      value={regForm.semester}
                      onChange={(e) =>
                        setRegForm({ ...regForm, semester: Number(e.target.value) })
                      }
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <option key={sem} value={sem}>
                          Semester {sem}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="regPhone">Phone Number</label>
                  <div className="input-wrap">
                    <Phone size={17} className="input-icon" />
                    <input
                      id="regPhone"
                      type="tel"
                      placeholder="+91 98765 00000"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="regPassword">Create Password</label>
                  <div className="input-wrap">
                    <Lock size={17} className="input-icon" />
                    <input
                      id="regPassword"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Min. 6 characters"
                      minLength={6}
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  'Creating student record...'
                ) : (
                  <>
                    Register &amp; Enter Portal
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>
          )}

          <p className="auth-footer-note">
            Need help accessing your institutional account? Contact the{' '}
            <span>Office of the Registrar</span>.
          </p>
        </div>
      </main>
    </div>
  );
}
