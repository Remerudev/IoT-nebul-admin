// src/components/PatientList.jsx
import { useState, useEffect } from 'react';

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/patients')
      .then(res => res.json())
      .then(data => {
        setPatients(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center py-8">Loading patients...</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded-lg shadow">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 border">Name</th>
            <th className="py-2 px-4 border">Age</th>
            <th className="py-2 px-4 border">Contact</th>
            <th className="py-2 px-4 border">Condition</th>
            <th className="py-2 px-4 border">Priority</th>
          </tr>
        </thead>
        <tbody>
          {patients.length > 0 ? (
            patients.map((p) => (
              <tr key={p._id} className={p.isPriority ? 'bg-red-50' : ''}>
                <td className="py-2 px-4 border">{p.name}</td>
                <td className="py-2 px-4 border">{p.age}</td>
                <td className="py-2 px-4 border">{p.contact}</td>
                <td className="py-2 px-4 border">{p.medicalCondition}</td>
                <td className="py-2 px-4 border text-center">
                  {p.isPriority ? '⚠️ High' : 'Normal'}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                No patients yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}