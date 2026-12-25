import React from 'react'
export default function Sidebar({route,setRoute}){
  return (
    <aside className="sidebar">
      <div className="brand">Modern AI Health</div>
      <div className="nav">
        <button className={route==='dashboard'?'active':''} onClick={()=>setRoute('dashboard')}>Dashboard</button>
        <button className={route==='symptoms'?'active':''} onClick={()=>setRoute('symptoms')}>Symptom Checker</button>
        <button className={route==='chat'?'active':''} onClick={()=>setRoute('chat')}>Chatbot</button>
        <button className={route==='booking'?'active':''} onClick={()=>setRoute('booking')}>Teleconsult Booking</button>
        <button className={route==='ehr'?'active':''} onClick={()=>setRoute('ehr')}>EHR / Reports</button>
      </div>
      <div style={{marginTop:20,fontSize:13,color:'var(--muted)'}}>
        Demo frontend • mock data • no backend
      </div>
    </aside>
  )
}
