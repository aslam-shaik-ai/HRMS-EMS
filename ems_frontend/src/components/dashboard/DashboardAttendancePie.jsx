import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = ["#22c55e", "#ef4444"];

export default function DashboardAttendancePie({ present = 0, absent = 0 }) {
  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  if (present === 0 && absent === 0) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl h-75 text-gray-400">
        Attendance Overview
        <div className="mt-6 text-sm">No attendance data</div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl p-4 h-65">
      <h3 className="text-lg text-red-500 ">Attendance Overview</h3>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={4}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
