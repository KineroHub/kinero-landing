import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from "lucide-react";

const data = [
  { month: 'Gen', value: 150 },
  { month: 'Feb', value: 220 },
  { month: 'Mar', value: 280 },
  { month: 'Apr', value: 350 },
  { month: 'Mag', value: 420 },
  { month: 'Giu', value: 500 },
];

export function FinancialTrends() {
  return (
    <div className="bg-[#1A1A1A] border border-[rgba(255,255,255,0.1)] rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-white font-semibold text-base tracking-tight">Trend Finanziamenti Settore</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[#2ED47A] text-xs">
            <TrendingUp size={13} />
            <span>+12%</span>
          </div>
          <span className="text-[#8C8C8C] text-[11px]">vs mese precedente</span>
        </div>
      </div>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="month" 
              stroke="#8C8C8C"
              tick={{ fill: '#8C8C8C', fontSize: 10 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis 
              stroke="#8C8C8C"
              tick={{ fill: '#8C8C8C', fontSize: 10 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1A1A1A', 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '11px'
              }}
              cursor={{ fill: 'rgba(46,212,122,0.1)' }}
              formatter={(value) => [`€${value}k`, 'Finanziamenti']}
            />
            <Bar 
              dataKey="value" 
              fill="#2ED47A" 
              radius={[4, 4, 0, 0]}
              maxBarSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}