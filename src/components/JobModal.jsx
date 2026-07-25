import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { STATUS_OPTIONS } from '../data/jobs'

const emptyForm = {
  company: '',
  position: '',
  status: '',
  date: '',
}

function JobModal({ onAdd, onClose }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  // Allow closing the modal with the Escape key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  function validate() {
    const newErrors = {}
    if (!form.company.trim()) newErrors.company = 'Company name is required.'
    if (!form.position.trim()) newErrors.position = 'Position is required.'
    if (!form.status) newErrors.status = 'Please select a status.'
    if (!form.date) newErrors.date = 'Application date is required.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return
    onAdd(form)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title">Add Application</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="company">Company Name</label>
            <input
              id="company"
              type="text"
              placeholder="e.g. Google"
              value={form.company}
              onChange={(e) => handleChange('company', e.target.value)}
              className={errors.company ? 'input-error' : ''}
            />
            {errors.company && <span className="field-error">{errors.company}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="position">Position</label>
            <input
              id="position"
              type="text"
              placeholder="e.g. Frontend Intern"
              value={form.position}
              onChange={(e) => handleChange('position', e.target.value)}
              className={errors.position ? 'input-error' : ''}
            />
            {errors.position && <span className="field-error">{errors.position}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className={errors.status ? 'input-error' : ''}
            >
              <option value="">Select status</option>
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.status && <span className="field-error">{errors.status}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="date">Application Date</label>
            <input
              id="date"
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Application
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default JobModal
