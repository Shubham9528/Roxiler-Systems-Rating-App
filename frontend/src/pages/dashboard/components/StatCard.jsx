export default function StatCard({ title, value, icon: Icon, colorClass = "from-indigo-500 to-violet-500" }) {
  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6 relative overflow-hidden group hover:border-slate-600 transition-colors">
      {/* Background Gradient Glow */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${colorClass} rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity`} />
      
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClass} bg-opacity-10 shadow-inner`}>
          <Icon className="text-white" size={24} />
        </div>
      </div>
    </div>
  );
}
