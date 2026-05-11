import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#6366f1', '#14b8a6', '#f43f5e'];

export default function UserOriginChart({ users }) {
  const data = useMemo(() => {
    const cityCounts = {};
    users.forEach(u => {
      const city = u.city || 'Unknown';
      cityCounts[city] = (cityCounts[city] || 0) + 1;
    });
    return Object.entries(cityCounts)
      .map(([city, count]) => ({ city, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6); // Top 6 cities
  }, [users]);

  return (
    <div className="card p-4 shadow-sm border-0 mb-4" style={{ borderRadius: '16px', background: '#ffffffee', backdropFilter: 'blur(4px)' }}>
      <h5 className="fw-bold mb-4">
        <i className="bi bi-geo-alt-fill text-primary me-2" />
        User Locations
      </h5>

      <div className="row">
        {/* Pie Chart */}
        <div className="col-md-6">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="city"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="col-md-6">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis dataKey="city" type="category" />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#4f46e5" name="Users" barSize={20} radius={[10, 10, 10, 10]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
