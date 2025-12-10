import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Attendance() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    api.get('/attendance').then(res => setRecords(res.data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Attendance (Today)</h1>
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Student</th>
            <th className="text-left p-2">Check-In</th>
            <th className="text-left p-2">Check-Out</th>
            <th className="text-left p-2">Method</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r.id} className="border-b">
              <td className="p-2">{r.student?.firstName} {r.student?.lastName}</td>
              <td className="p-2">{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'}</td>
              <td className="p-2">{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-'}</td>
              <td className="p-2">{r.method}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
