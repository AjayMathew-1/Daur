import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import HomePage from '../pages/Home/HomePage'
import InfoPage from '../pages/Info/InfoPage'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Every route nested inside MainLayout automatically gets the Footer */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pages/:slug" element={<InfoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
