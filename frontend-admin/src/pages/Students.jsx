import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get('/students').then(res => setStudents(res.data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Students</h1>
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Name</th>
            <th className="text-left p-2">Parent Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} className="border-b">
              <td className="p-2">{s.firstName} {s.lastName}</td>
              <td className="p-2">{s.parent?.email || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
