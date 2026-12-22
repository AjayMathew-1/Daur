import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

export default function MainLayout() {
  const { pathname, hash } = useLocation()

  // Scroll to hash anchor or top smoothly on route changes
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F3] text-[#2B1B12]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Persistent Floating WhatsApp Chat Button */}
      <WhatsAppFloat />
    </div>
  )
}
