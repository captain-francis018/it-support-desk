import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import TicketsPage from './pages/tickets/TicketsPage'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        {isSidebarOpen && (
          <button
            className="sidebar-overlay"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Fermer le menu"
          />
        )}

        <main className="main-content">
          <Header
            onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/tickets"
              element={<TicketsPage searchQuery={searchQuery} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App