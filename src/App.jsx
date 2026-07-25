import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import JobModal from './components/JobModal'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import Analytics from './pages/Analytics'
import { loadJobs, saveJobs, generateJobId } from './data/jobs'

// Maps each route to the title shown in the Navbar
const PAGE_TITLES = {
  '/': 'Dashboard',
  '/dashboard': 'Dashboard',
  '/applications': 'Applications',
  '/analytics': 'Analytics',
}

function App() {
  const [jobs, setJobs] = useState(() => loadJobs())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()

  // Persist jobs to LocalStorage any time the jobs array changes.
  // This runs after state updates only, so it never loops.
  useEffect(() => {
    saveJobs(jobs)
  }, [jobs])

  // Close the mobile sidebar whenever the route changes
  useEffect(() => {
    setIsSidebarOpen(false)
  }, [location.pathname])

  function handleAddJob(newJob) {
    const jobWithId = { ...newJob, id: generateJobId() }
    setJobs((prevJobs) => [jobWithId, ...prevJobs])
    setIsModalOpen(false)
  }

  function handleDeleteJob(jobId) {
    setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId))
  }

  const pageTitle = PAGE_TITLES[location.pathname] || 'JobTrack'

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="app-main">
        <Navbar
          pageTitle={pageTitle}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="app-content">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard jobs={jobs} onAddClick={() => setIsModalOpen(true)} onDelete={handleDeleteJob} />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard jobs={jobs} onAddClick={() => setIsModalOpen(true)} onDelete={handleDeleteJob} />
              }
            />
            <Route
              path="/applications"
              element={
                <Applications jobs={jobs} onAddClick={() => setIsModalOpen(true)} onDelete={handleDeleteJob} />
              }
            />
            <Route path="/analytics" element={<Analytics jobs={jobs} />} />
          </Routes>
        </main>
      </div>

      {isModalOpen && (
        <JobModal onAdd={handleAddJob} onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  )
}

export default App
