import { useState } from 'react';
import api from '../lib/api';

export default function Reports() {
  const [studentId, setStudentId] = useState('');
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    if (!studentId) return;
    const res = await api.get(`/reports/student/${studentId}`);
    setReports(res.data);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Daily Reports</h1>
      <div className="mb-4 flex gap-2">
        <input
          className="border px-2 py-1"
          placeholder="Student ID"
          value={studentId}
          onChange={e => setStudentId(e.target.value)}
        />
        <button
          onClick={fetchReports}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Load
        </button>
      </div>
      <ul className="space-y-2">
        {reports.map(r => (
          <li key={r.id} className="bg-white border p-3 rounded">
            <div className="font-semibold">{new Date(r.date).toLocaleDateString()} – {r.mood}</div>
            {r.notes && <div className="text-sm text-slate-600">{r.notes}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
