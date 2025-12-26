import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Apps from './pages/Apps'
import AppDetail from './pages/AppDetail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/app/:appId" element={<AppDetail />} />
      </Routes>
    </Layout>
  )
}

export default App
