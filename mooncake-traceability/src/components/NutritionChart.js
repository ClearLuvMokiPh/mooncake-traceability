import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const NutritionChart = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const data = [
    { name: '能量', value: 1917, unit: '千焦', color: '#f59e0b' },
    { name: '蛋白质', value: 9.4, unit: '克', color: '#10b981' },
    { name: '脂肪', value: 24.2, unit: '克', color: '#6366f1' },
    { name: '碳水化合物', value: 50.7, unit: '克', color: '#3b82f6' },
    { name: '钠', value: 420, unit: '毫克', color: '#ef4444' },
  ];

  const handleMouseOver = (data, index) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-xl rounded-lg backdrop-blur-sm bg-opacity-95">
          <p className="font-bold text-lg text-gray-800">{payload[0].payload.name}</p>
          <p className="text-sm text-gray-600 font-medium">{payload[0].value} {payload[0].payload.unit}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-center mb-4">
        <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full mr-3"></div>
        <h3 className="font-bold text-xl mb-4 text-center">营养成分可视化</h3>
        <div className="w-8 h-1 bg-gradient-to-r from-accent to-primary rounded-full ml-3"></div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 20,
              left: 10,
              bottom: 30,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ fill: '#f3f4f6', radius: 4 }}
            />
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="circle"
              iconSize={10}
              formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
            />
            <Bar 
              dataKey="value" 
              name="含量"
              onMouseOver={handleMouseOver}
              onMouseLeave={handleMouseLeave}
              radius={[4, 4, 0, 0]}
              animationDuration={1500}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke={index === activeIndex ? '#ffffff' : 'none'}
                  strokeWidth={index === activeIndex ? 2 : 0}
                  opacity={index === activeIndex ? 1 : 0.9}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 text-sm text-gray-500 text-center flex items-center justify-center">
        <i className="fa fa-info-circle mr-2 text-primary"></i>
        <p>点击柱状图上可查看详细数值</p>
      </div>
    </div>
  );
};

export default NutritionChart;