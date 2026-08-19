import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div 
        className="p-3 shadow-lg rounded-3 small border"
        style={{ backgroundColor: '#1a2238', borderColor: 'rgba(255, 255, 255, 0.15)' }}
      >
        <div className="fw-bold text-white mb-2 border-bottom border-secondary pb-1">{label}</div>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="d-flex align-items-center justify-content-between gap-3 mb-1">
            <span style={{ color: entry.color }} className="fw-medium">
              <i className="bi bi-circle-fill me-1" style={{ fontSize: '0.55rem' }}></i>
              {entry.name}:
            </span>
            <span className="fw-bold text-white">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const IncomeExpenseChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="bi bi-bar-chart-line fs-1 text-secondary d-block mb-2"></i>
        <p className="small mb-0">No monthly transaction data available yet</p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.07)" />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 12 }} 
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            tickFormatter={(val) => `$${val}`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }} />
          <Legend 
            verticalAlign="top" 
            align="right" 
            height={36} 
            iconType="circle"
            formatter={(value) => <span className="small text-light fw-medium me-2">{value}</span>}
          />
          <Bar 
            dataKey="Income" 
            fill="#10b981" 
            radius={[6, 6, 0, 0]} 
            maxBarSize={40}
          />
          <Bar 
            dataKey="Expense" 
            fill="#f43f5e" 
            radius={[6, 6, 0, 0]} 
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IncomeExpenseChart;
