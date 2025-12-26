import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const STORAGE_KEY = 'app-task-manager-data'

const initialState = {
  apps: [],
}

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : initialState
  } catch {
    return initialState
  }
}

const saveToStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

const appReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_APP': {
      const newApp = {
        id: Date.now().toString(),
        name: action.payload.name,
        icon: action.payload.icon,
        color: action.payload.color,
        tasks: [],
        createdAt: new Date().toISOString(),
      }
      return { ...state, apps: [...state.apps, newApp] }
    }

    case 'DELETE_APP': {
      return {
        ...state,
        apps: state.apps.filter((app) => app.id !== action.payload),
      }
    }

    case 'UPDATE_APP': {
      return {
        ...state,
        apps: state.apps.map((app) =>
          app.id === action.payload.id
            ? { ...app, ...action.payload.updates }
            : app
        ),
      }
    }

    case 'ADD_TASK': {
      return {
        ...state,
        apps: state.apps.map((app) =>
          app.id === action.payload.appId
            ? {
                ...app,
                tasks: [
                  ...app.tasks,
                  {
                    id: Date.now().toString(),
                    title: action.payload.title,
                    description: action.payload.description || '',
                    completed: false,
                    dueDate: action.payload.dueDate || null,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }
            : app
        ),
      }
    }

    case 'UPDATE_TASK': {
      return {
        ...state,
        apps: state.apps.map((app) =>
          app.id === action.payload.appId
            ? {
                ...app,
                tasks: app.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? { ...task, ...action.payload.updates }
                    : task
                ),
              }
            : app
        ),
      }
    }

    case 'DELETE_TASK': {
      return {
        ...state,
        apps: state.apps.map((app) =>
          app.id === action.payload.appId
            ? {
                ...app,
                tasks: app.tasks.filter(
                  (task) => task.id !== action.payload.taskId
                ),
              }
            : app
        ),
      }
    }

    case 'TOGGLE_TASK': {
      return {
        ...state,
        apps: state.apps.map((app) =>
          app.id === action.payload.appId
            ? {
                ...app,
                tasks: app.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? { ...task, completed: !task.completed }
                    : task
                ),
              }
            : app
        ),
      }
    }

    default:
      return state
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, null, loadFromStorage)

  useEffect(() => {
    saveToStorage(state)
  }, [state])

  const addApp = (name, icon, color) => {
    dispatch({ type: 'ADD_APP', payload: { name, icon, color } })
  }

  const deleteApp = (appId) => {
    dispatch({ type: 'DELETE_APP', payload: appId })
  }

  const updateApp = (id, updates) => {
    dispatch({ type: 'UPDATE_APP', payload: { id, updates } })
  }

  const addTask = (appId, title, description, dueDate) => {
    dispatch({ type: 'ADD_TASK', payload: { appId, title, description, dueDate } })
  }

  const updateTask = (appId, taskId, updates) => {
    dispatch({ type: 'UPDATE_TASK', payload: { appId, taskId, updates } })
  }

  const deleteTask = (appId, taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: { appId, taskId } })
  }

  const toggleTask = (appId, taskId) => {
    dispatch({ type: 'TOGGLE_TASK', payload: { appId, taskId } })
  }

  const getAppById = (appId) => {
    return state.apps.find((app) => app.id === appId)
  }

  const getTotalTasks = () => {
    return state.apps.reduce((total, app) => total + app.tasks.length, 0)
  }

  const getCompletedTasks = () => {
    return state.apps.reduce(
      (total, app) => total + app.tasks.filter((t) => t.completed).length,
      0
    )
  }

  const getPendingTasks = () => {
    return getTotalTasks() - getCompletedTasks()
  }

  return (
    <AppContext.Provider
      value={{
        apps: state.apps,
        addApp,
        deleteApp,
        updateApp,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        getAppById,
        getTotalTasks,
        getCompletedTasks,
        getPendingTasks,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
