import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import {
  LayoutGrid,
  CheckCircle2,
  Clock,
  ListTodo,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const StatCard = ({ icon: Icon, label, value, color, gradient }) => (
  <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-6 shadow-xl`}>
    <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
      <Icon size={128} />
    </div>
    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${color} mb-4`}>
      <Icon size={24} className="text-white" />
    </div>
    <p className="text-3xl font-bold text-white mb-1">{value}</p>
    <p className="text-sm text-white/70">{label}</p>
  </div>
)

const Dashboard = () => {
  const { apps, getTotalTasks, getCompletedTasks, getPendingTasks } = useAppContext()

  const stats = [
    {
      icon: LayoutGrid,
      label: 'Total Apps',
      value: apps.length,
      color: 'bg-blue-600',
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      icon: ListTodo,
      label: 'Total Tasks',
      value: getTotalTasks(),
      color: 'bg-purple-600',
      gradient: 'from-purple-600 to-purple-800',
    },
    {
      icon: CheckCircle2,
      label: 'Completed',
      value: getCompletedTasks(),
      color: 'bg-emerald-600',
      gradient: 'from-emerald-600 to-emerald-800',
    },
    {
      icon: Clock,
      label: 'Pending',
      value: getPendingTasks(),
      color: 'bg-amber-600',
      gradient: 'from-amber-600 to-amber-800',
    },
  ]

  const recentApps = apps.slice(-4).reverse()

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Sparkles className="text-yellow-400" />
          Dashboard
        </h1>
        <p className="text-slate-400">Welcome back! Here's an overview of your apps and tasks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Apps</h2>
            <Link
              to="/apps"
              className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {recentApps.length === 0 ? (
            <div className="text-center py-12">
              <LayoutGrid size={48} className="mx-auto text-slate-600 mb-4" />
              <p className="text-slate-400">No apps yet. Create your first app!</p>
              <Link
                to="/apps"
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Create App <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentApps.map((app) => (
                <Link
                  key={app.id}
                  to={`/app/${app.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: app.color + '30' }}
                  >
                    {app.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate">{app.name}</h3>
                    <p className="text-sm text-slate-400">
                      {app.tasks.length} tasks · {app.tasks.filter((t) => t.completed).length} completed
                    </p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Task Progress</h2>
          
          {getTotalTasks() === 0 ? (
            <div className="text-center py-12">
              <ListTodo size={48} className="mx-auto text-slate-600 mb-4" />
              <p className="text-slate-400">No tasks yet. Add tasks to your apps!</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Overall Progress</span>
                  <span className="text-white font-medium">
                    {Math.round((getCompletedTasks() / getTotalTasks()) * 100)}%
                  </span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${(getCompletedTasks() / getTotalTasks()) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <CheckCircle2 className="text-emerald-500 mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">{getCompletedTasks()}</p>
                  <p className="text-sm text-slate-400">Completed</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <Clock className="text-amber-500 mb-2" size={24} />
                  <p className="text-2xl font-bold text-white">{getPendingTasks()}</p>
                  <p className="text-sm text-slate-400">Pending</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
