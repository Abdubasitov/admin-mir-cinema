import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './admin/components/AdminLayout'
import Dashboard from './admin/pages/Dashboard'
import Schedule from './admin/pages/Schedule'
import Bookings from './admin/pages/Bookings'
import Films from './admin/pages/Films'
import Halls from './admin/pages/Halls'
import Prices from './admin/pages/Prices'
import Clients from './admin/pages/Clients'
import Mailings from './admin/pages/Mailings'
import Expenses from './admin/pages/Expenses'
import Bar from './admin/pages/Bar'
import Ads from './admin/pages/Ads'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="films" element={<Films />} />
              <Route path="halls" element={<Halls />} />
              <Route path="prices" element={<Prices />} />
              <Route path="clients" element={<Clients />} />
              <Route path="mailings" element={<Mailings />} />
              <Route path="expenses" element={<Expenses />} />
              <Route path="bar" element={<Bar />} />
              <Route path="ads" element={<Ads />} />
              <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
            </Routes>
          </AdminLayout>
        } />
      </Routes>
    </BrowserRouter>
  )
}
