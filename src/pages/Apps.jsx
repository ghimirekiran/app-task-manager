import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { Plus, Trash2, ArrowRight, X, Grid3X3 } from 'lucide-react'

const ICONS = ['📁', '💼', '📚', '🎮', '🏠', '💪', '🎯', '🎨', '🎵', '💡', '🔧', '📱', '💻', '🛒', '✈️', '🍔']
const COLORS = [
  '#3B82F6', '#8B5CF6', '#EC4899', '#EF4444', '#F97316',
  '#EAB308', '#22C55E', '#14B8A6', '#06B6D4', '#6366F1',
]

const Apps = () => {
  const { apps, addApp, deleteApp } = useAppContext()
  const [showModal, setShowModal] = useState(false)
  const [newApp, setNewApp] = useState({ name: '', icon: '📁', color: '#3B82F6' })
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleAddApp = (e) => {
    e.preventDefault()
    if (newApp.name.trim()) {
      addApp(newApp.name.trim(), newApp.icon, newApp.color)
      setNewApp({ name: '', icon: '📁', color: '#3B82F6' })
      setShowModal(false)
    }
  }

  const handleDelete = (appId) => {
    deleteApp(appId)
    setDeleteConfirm(null)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Grid3X3 className="text-blue-400" />
            My Apps
          </h1>
          <p className="text-slate-400">Manage your apps and organize tasks within them.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all hover:scale-105"
        >
          <Plus size={20} />
          New App
        </button>
      </div>

      {apps.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-slate-800 flex items-center justify-center">
            <Grid3X3 size={48} className="text-slate-600" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">No apps yet</h2>
          <p className="text-slate-400 mb-6">Create your first app to start organizing tasks!</p>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
          >
            <Plus size={20} />
            Create Your First App
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {apps.map((app) => (
            <div
              key={app.id}
              className="group relative rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 overflow-hidden hover:border-slate-600/50 transition-all hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div
                className="h-2"
                style={{ backgroundColor: app.color }}
              />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                    style={{ backgroundColor: app.color + '20' }}
                  >
                    {app.icon}
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setDeleteConfirm(app.id)
                    }}
                    className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 truncate">{app.name}</h3>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">
                    {app.tasks.length} tasks
                  </span>
                  <span className="text-emerald-400">
                    {app.tasks.filter((t) => t.completed).length} done
                  </span>
                </div>

                {app.tasks.length > 0 && (
                  <div className="mt-4 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(app.tasks.filter((t) => t.completed).length / app.tasks.length) * 100}%`,
                        backgroundColor: app.color,
                      }}
                    />
                  </div>
                )}

                <Link
                  to={`/app/${app.id}`}
                  className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors"
                >
                  Open App <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Create New App</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddApp} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  App Name
                </label>
                <input
                  type="text"
                  value={newApp.name}
                  onChange={(e) => setNewApp({ ...newApp, name: e.target.value })}
                  placeholder="e.g., Work, Personal, Study..."
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Choose Icon
                </label>
                <div className="grid grid-cols-8 gap-2">
                  {ICONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setNewApp({ ...newApp, icon })}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                        newApp.icon === icon
                          ? 'bg-blue-600 ring-2 ring-blue-400'
                          : 'bg-slate-700/50 hover:bg-slate-700'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Choose Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewApp({ ...newApp, color })}
                      className={`w-10 h-10 rounded-lg transition-all ${
                        newApp.color === color ? 'ring-2 ring-white scale-110' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newApp.name.trim()}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create App
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl p-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
                <Trash2 size={32} className="text-red-500" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Delete App?</h2>
              <p className="text-slate-400 mb-6">
                This will permanently delete the app and all its tasks. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Apps
