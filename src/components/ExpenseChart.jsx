import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const CATEGORY_COLORS = {
  Food: '#f59e0b',        // Amber
  Shopping: '#ec4899',    // Pink
  Transport: '#06b6d4',   // Cyan
  Bills: '#f43f5e',        // Rose
  Entertainment: '#a855f7',// Purple
  Health: '#10b981',       // Emerald
  Education: '#3b82f6',    // Blue
  Other: '#64748b'         // Slate
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div 
        className="p-2.5 rounded-3 shadow-lg border"
        style={{ backgroundColor: '#1a2238', borderColor: 'rgba(255, 255, 255, 0.15)' }}
      >
        <div className="fw-semibold text-white mb-1 d-flex align-items-center gap-1.5 small">
          <span 
            className="d-inline-block rounded-circle" 
            style={{ width: 8, height: 8, backgroundColor: data.payload.fill || '#3b82f6' }}
          ></span>
          {data.name}
        </div>
        <div className="text-expense fw-bold">
          {formatCurrency(data.value)}
        </div>
      </div>
    );
  }
  return null;
};

const ExpenseChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="bi bi-pie-chart fs-1 text-secondary d-block mb-2"></i>
        <p className="small mb-0">No expense records logged yet to generate category chart</p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} 
                stroke="#121829"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            formatter={(value) => <span className="small text-light fw-medium">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
