export default function StatCard({ title, value, icon: Icon, colorClass = "from-indigo-500 to-violet-500" }) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-200 shadow-sm hover:shadow-md transition-all">
      {/* Background Gradient Glow */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${colorClass} rounded-full blur-2xl opacity-15 group-hover:opacity-25 transition-opacity`} />
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
        </div>
        
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClass} text-white shadow-md shadow-indigo-500/10`}>
          <Icon className="text-white" size={24} />
        </div>
      </div>
    </div>
  );
}

