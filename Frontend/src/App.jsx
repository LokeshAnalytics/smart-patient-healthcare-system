import React, {useState, useEffect} from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import SymptomChecker from './components/SymptomChecker'
import Chatbot from './components/Chatbot'
import EHR from './components/EHR'
import Booking from './components/Booking'

export default function App(){
  const [route, setRoute] = useState('dashboard')

  useEffect(()=>{
    document.title = 'Modern AI Health'
  },[])

  return (
    <div className="app">
      <Sidebar route={route} setRoute={setRoute} />
      <main className="main">
        <header className="main-header">
          <h1>Modern AI Health</h1>
          <div className="user-info">Welcome — Patient</div>
        </header>

        <section className="content">
          {route === 'dashboard' && <Dashboard setRoute={setRoute} />}
          {route === 'symptoms' && <SymptomChecker />}
          {route === 'chat' && <Chatbot />}
          {route === 'ehr' && <EHR />}
          {route === 'booking' && <Booking />}
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Modern AI Health — Demo frontend (mock data)
        </footer>
      </main>
    </div>
  )
}
