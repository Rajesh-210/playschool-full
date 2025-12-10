import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-4">
      <div className="max-w-6xl mx-auto px-4 py-3 flex gap-4">
        <Link to="/" className="font-semibold text-blue-600">Dashboard</Link>
        <Link to="/students">Students</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/reports">Reports</Link>
      </div>
    </nav>
  );
}
