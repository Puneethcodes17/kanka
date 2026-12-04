import { useEffect, useState } from 'react';
import AuthPage from './components/AuthPage';
import StudentDashboard from './components/StudentDashboard';
import { studentApi } from './services/api';

const TOKEN_KEY = 'kanaka_student_token';

export default function App() {
  const [student, setStudent] = useState(null);
  const [notices, setNotices] = useState([]);
  const [bootstrapping, setBootstrapping] = useState(true);

  const loadStudentPortal = async () => {
    try {
      const data = await studentApi.getProfile();
      setStudent(data.student);
      setNotices(data.notices || []);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setStudent(null);
    } finally {
      setBootstrapping(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      loadStudentPortal();
    } else {
      setBootstrapping(false);
    }
  }, []);

  const handleAuthSuccess = async (token, loggedInStudent) => {
    localStorage.setItem(TOKEN_KEY, token);
    setStudent(loggedInStudent);
    await loadStudentPortal();
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setStudent(null);
    setNotices([]);
  };

  if (bootstrapping) {
    return (
      <div className="splash-loader">
        <div className="spinner" />
        <p>Loading Kanaka Student Portal...</p>
      </div>
    );
  }

  if (!student) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <StudentDashboard
      student={student}
      notices={notices}
      onLogout={handleLogout}
      onStudentUpdated={setStudent}
    />
  );
}
