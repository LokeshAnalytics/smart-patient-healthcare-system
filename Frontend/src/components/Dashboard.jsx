import React, {useState, useEffect} from 'react'
export default function Dashboard({setRoute}){
  const [vitals, setVitals] = useState({hr:72, spo2:98, temp:36.6})
  useEffect(()=>{
    const id = setInterval(()=>{
      setVitals(v=>({
        hr: v.hr + (Math.random()*2-1),
        spo2: Math.min(100, v.spo2 + (Math.random()*0.4-0.2)),
        temp: (36.4 + Math.random()*0.6).toFixed(1)
      }))
    },2000)
    return ()=>clearInterval(id)
  },[])
  return (
    <div>
      <div className="grid">
        <div className="card">
          <div className="kpi">
            <div>
              <h3>Live Monitoring</h3>
              <div className="small">Simulated wearable readings</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontWeight:700,fontSize:18}}>{Math.round(vitals.hr)} bpm</div>
              <div className="small">HR</div>
            </div>
          </div>
          <div style={{marginTop:12,display:'flex',gap:12}}>
            <div className="card" style={{flex:1,textAlign:'center',padding:12}}>
              <div style={{fontSize:20,fontWeight:700}}>{vitals.spo2.toFixed(0)}%</div>
              <div className="small">SpO₂</div>
            </div>
            <div className="card" style={{flex:1,textAlign:'center',padding:12}}>
              <div style={{fontSize:20,fontWeight:700}}>{vitals.temp}°C</div>
              <div className="small">Temperature</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Quick Actions</h3>
          <div className="small">Shortcuts to main features</div>
          <div className="form-row" style={{marginTop:12}}>
            <button className="primary" onClick={()=>setRoute('symptoms')}>Check Symptoms</button>
            <button className="primary" onClick={()=>setRoute('chat')}>Open Chatbot</button>
            <button className="primary" onClick={()=>setRoute('booking')}>Book Teleconsult</button>
          </div>
        </div>
      </div>

      <div style={{marginTop:18}} className="grid">
        <div className="card">
          <h3>Recent Reports</h3>
          <div className="list">
            <div className="record"><strong>BP Report</strong> — 04 Nov 2025</div>
            <div className="record"><strong>Blood Test</strong> — 22 Oct 2025</div>
            <div className="record"><strong>Chest X-Ray</strong> — 10 Sep 2025</div>
          </div>
        </div>

        <div className="card">
          <h3>AI Insights</h3>
          <div className="small">Simple heuristic for demo</div>
          <div style={{marginTop:12}}>
            <div>- High heart rate with fever suggests follow-up</div>
            <div>- Low SpO₂ &amp; breathlessness → urgent care</div>
          </div>
        </div>
      </div>
    </div>
  )
}
