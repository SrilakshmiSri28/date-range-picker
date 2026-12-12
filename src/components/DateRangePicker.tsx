
import { useId, useState } from 'react'

export type DateRange = {
  startDate: string
  endDate: string
}

type DateRangePickerProps = {
  title: string
  subtitle: string
  onApply?: (range: DateRange) => void
  isLoading?: boolean
  errorMessage?: string
  isEmpty?: boolean
  availableDates?: string[]
}

function DateRangePicker({
  title,
  subtitle,
  onApply,
  isLoading = false,
  errorMessage = '',
  isEmpty = false,
  availableDates = [],
}: DateRangePickerProps) {
  const id = useId()
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'success' | 'error' | ''>('')

  const handleSubmit = () => {
    if (!startDate || !endDate) {
      setMessage('Please select both start date and end date.')
      setStatus('error')
      return
    }

    if (endDate < startDate) {
      setMessage('End date cannot be earlier than start date.')
      setStatus('error')
      return
    }

    setMessage(`Selected range: ${startDate} to ${endDate}`)
    setStatus('success')
    onApply?.({ startDate, endDate })
  }

  const clearDates = () => {
    setStartDate('')
    setEndDate('')
    setMessage('')
    setStatus('')
  }

  const handleDateChange = (value: string, field: 'start' | 'end') => {
    if (availableDates.length > 0 && !availableDates.includes(value)) {
      setMessage('Please select a date available in this dataset.')
      setStatus('error')
      return
    }

    if (field === 'start') {
      setStartDate(value)
      if (endDate && endDate < value) setEndDate('')
    } else {
      setEndDate(value)
    }

    setMessage('')
    setStatus('')
  }

  return (
    <section className="picker-card">
      <div className="icon">📅</div>

      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>

      {isLoading ? (
        <p role="status">Loading date options...</p>
      ) : errorMessage ? (
        <p className="message error" role="alert">{errorMessage}</p>
      ) : isEmpty ? (
        <p className="message" role="status">
          No available dates in this dataset.
        </p>
      ) : (
        <>
          <div className="date-fields">
            <div className="field">
              <label htmlFor={`start-${id}`}>Start Date</label>
              <input
                id={`start-${id}`}
                type="date"
                value={startDate}
                onChange={(e) => handleDateChange(e.target.value, 'start')}
              />
            </div>

            <div className="field">
              <label htmlFor={`end-${id}`}>End Date</label>
              <input
                id={`end-${id}`}
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => handleDateChange(e.target.value, 'end')}
              />
            </div>
          </div>

          <div className="actions">
            <button className="submit-btn" onClick={handleSubmit}>
              Apply Date Range
            </button>

            <button className="clear-btn" onClick={clearDates}>
              Clear
            </button>
          </div>

          {message && (
            <p className={`message ${status}`} role="status">
              {status === 'success' ? '✓ ' : '⚠ '}
              {message}
            </p>
          )}

          <div className="info">
            <strong>Note:</strong> Please select a valid date range.
          </div>
        </>
      )}
    </section>
  )
}

export default DateRangePicker
