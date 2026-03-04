import { useMemo, memo } from 'react';
import { useCRMStore } from '../store/useCRMStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Users, Briefcase, DollarSign, Clock, ArrowUpRight } from 'lucide-react';

const StatCard = memo(({ label, value, icon: Icon, color, trend }: any) => (
  <div className="glass-card p-6 flex flex-col gap-4 hover:border-primary/50 group">
    <div className="flex items-center justify-between">
      <div className="p-3 rounded-xl bg-surface border border-border group-hover:scale-110 transition-transform duration-500">
        <Icon className={color} size={24} />
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-success text-xs font-bold bg-success/10 px-2 py-1 rounded-full">
          <ArrowUpRight size={14} />
          {trend}
        </div>
      )}
    </div>
    <div>
      <p className="text-textSecondary text-sm font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold tracking-tight">{value}</p>
    </div>
  </div>
));
StatCard.displayName = 'StatCard';

export const Dashboard = () => {
  const matters = useCRMStore((state) => state.matters);
  const contacts = useCRMStore((state) => state.contacts);

  const stats = useMemo(() => {
    const total = matters.reduce((sum, m) => sum + (Number(m.value) || 0), 0);
    return {
      totalValue: total,
      avgValue: matters.length > 0 ? Math.round(total / matters.length) : 0,
      matterCount: matters.length,
      clientCount: contacts.length
    };
  }, [matters, contacts]);

  const chartData = useMemo(() => {
    const statusCounts = matters.reduce((acc: Record<string, number>, matter) => {
      acc[matter.status] = (acc[matter.status] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(statusCounts).map(([name, value]) => ({ name, value }));
  }, [matters]);

  const COLORS = ['#9E7FFF', '#38bdf8', '#f472b6', '#10b981'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Matters" value={stats.matterCount} icon={Briefcase} color="text-primary" trend="+12%" />
        <StatCard label="Active Clients" value={stats.clientCount} icon={Users} color="text-secondary" trend="+5%" />
        <StatCard label="Pipeline Value" value={`$${stats.totalValue.toLocaleString()}`} icon={DollarSign} color="text-success" trend="+18%" />
        <StatCard label="Avg. Value" value={`$${stats.avgValue.toLocaleString()}`} icon={TrendingUp} color="text-accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Clock className="text-primary animate-pulse-soft" size={20} /> 
              Matter Distribution
            </h3>
            <div className="text-xs text-textSecondary bg-white/5 px-3 py-1 rounded-full border border-border">Real-time</div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity cursor-pointer" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#262626', border: '1px solid #2F2F2F', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)' }}
                  itemStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
                  cursor={{ fill: 'transparent' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Pipeline Overview</h3>
            <select className="bg-background border border-border rounded-lg text-xs px-2 py-1 focus:outline-none focus:border-primary">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2F2F2F" vertical={false} />
                <XAxis dataKey="name" stroke="#A3A3A3" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#A3A3A3" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(158, 127, 255, 0.05)', radius: 8 }}
                  contentStyle={{ backgroundColor: '#262626', border: '1px solid #2F2F2F', borderRadius: '16px' }}
                />
                <Bar dataKey="value" fill="#9E7FFF" radius={[8, 8, 0, 0]} barSize={45}>
                  {chartData.map((_, index) => (
                    <Cell key={`bar-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
