// LocalStorage key used to persist application data across page refreshes
export const STORAGE_KEY = 'jobtrack_jobs'

// The only valid status values used throughout the app
export const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected']

// Sample data shown the first time someone opens the app (no LocalStorage yet)
export const sampleJobs = [
  {
    id: 'job-1',
    company: 'Google',
    position: 'Frontend Intern',
    status: 'Interview',
    date: '2026-06-18',
  },
  {
    id: 'job-2',
    company: 'Microsoft',
    position: 'Software Engineer Intern',
    status: 'Applied',
    date: '2026-06-25',
  },
  {
    id: 'job-3',
    company: 'Infosys',
    position: 'React Developer Intern',
    status: 'Rejected',
    date: '2026-05-30',
  },
  {
    id: 'job-4',
    company: 'Amazon',
    position: 'SDE Intern',
    status: 'Offer',
    date: '2026-07-02',
  },
  {
    id: 'job-5',
    company: 'TCS',
    position: 'Web Developer Intern',
    status: 'Applied',
    date: '2026-07-10',
  },
  {
    id: 'job-6',
    company: 'Accenture',
    position: 'Software Engineer Intern',
    status: 'Interview',
    date: '2026-07-15',
  },
]

// Reads jobs from LocalStorage. Falls back to sample data if nothing is saved
// yet, or if the saved data is corrupted for some reason.
export function loadJobs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return sampleJobs
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return sampleJobs
    return parsed
  } catch (error) {
    console.error('Failed to read jobs from LocalStorage:', error)
    return sampleJobs
  }
}

// Saves the current jobs array to LocalStorage
export function saveJobs(jobs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs))
  } catch (error) {
    console.error('Failed to save jobs to LocalStorage:', error)
  }
}

// Generates a reasonably unique id for a new application
export function generateJobId() {
  return `job-${Date.now()}-${Math.floor(Math.random() * 10000)}`
}

// Returns the CSS modifier class + display label for a given status,
// used to keep status badge styling consistent across the app
export function getStatusMeta(status) {
  switch (status) {
    case 'Interview':
      return { className: 'badge-interview', label: 'Interview' }
    case 'Offer':
      return { className: 'badge-offer', label: 'Offer' }
    case 'Rejected':
      return { className: 'badge-rejected', label: 'Rejected' }
    case 'Applied':
    default:
      return { className: 'badge-applied', label: 'Applied' }
  }
}

// Formats an ISO date string (YYYY-MM-DD) into a friendly display format
export function formatDate(isoDate) {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
