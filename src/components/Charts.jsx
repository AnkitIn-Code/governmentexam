import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';

const COLORS_PIE = ['#10b981', '#ef4444', '#f59e0b'];
const COLORS_BAR = ['#10b981', '#ef4444'];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card !p-3 !rounded-lg text-sm">
        <p className="font-semibold text-slate-700 dark:text-slate-200">
          {payload[0].name}: <span className="text-blue-600 dark:text-blue-400">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
}

export default function Charts({ result }) {
  if (!result) return null;

  const pieData = [
    { name: 'Correct', value: result.correct },
    { name: 'Wrong', value: result.wrong },
    { name: 'Unattempted', value: result.unattempted },
  ].filter(d => d.value > 0);

  const barData = [
    { name: 'Marks Gained', value: result.positiveMarks, fill: COLORS_BAR[0] },
    { name: 'Marks Lost', value: result.negativeMarksLost, fill: COLORS_BAR[1] },
  ];

  return (
    <div className="glass-card p-5 md:p-6 animate-fade-in-up">
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-5 flex items-center gap-2">
        <PieIcon className="w-4 h-4 text-purple-500" />
        Visual Analysis
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div>
          <p className="text-xs text-center font-medium text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">
            Question Distribution
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                animationBegin={300}
                animationDuration={1200}
              >
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS_PIE[['Correct', 'Wrong', 'Unattempted'].indexOf(entry.name)]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => (
                  <span className="text-xs text-slate-600 dark:text-slate-300">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div>
          <p className="text-xs text-center font-medium text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">
            Marks Gained vs Lost
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barGap={8}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                animationBegin={500}
                animationDuration={1200}
              >
                {barData.map((entry, index) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
