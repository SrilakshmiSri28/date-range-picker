
import './App.css'
import DateRangePicker from './components/DateRangePicker'
import { bookingDataset, reportDataset } from './data/mockData'

function App() {
  return (
    <main className="app">
      <DateRangePicker
        title="Booking Date Range"
        subtitle="Select your booking start and end dates."
        availableDates={bookingDataset.availableDates}
        onApply={(range) =>
          alert(`Booking dates: ${range.startDate} to ${range.endDate}`)
        }
      />

      <DateRangePicker
        title="Report Date Range"
        subtitle="Select the date range for your report."
        availableDates={reportDataset.availableDates}
        onApply={(range) =>
          alert(`Report dates: ${range.startDate} to ${range.endDate}`)
        }
      />
    </main>
  )
}

export default App
