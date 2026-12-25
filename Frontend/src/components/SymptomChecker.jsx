import React, {useState} from 'react'

function simplePredict(symptoms){
  // very simple heuristic rules for demo only
  const s = symptoms.join(' ').toLowerCase()
  if(s.includes('fever') && s.includes('cough')) return {disease:'Flu-like illness',prob:0.78}
  if(s.includes('chest') || s.includes('breath') || s.includes('sob')) return {disease:'Respiratory issue',prob:0.86}
  if(s.includes('headache') && s.includes('nausea')) return {disease:'Migraine / Viral',prob:0.6}
  if(s.includes('stomach') || s.includes('diarr')) return {disease:'Gastrointestinal',prob:0.7}
  return {disease:'General checkup advised',prob:0.45}
}

export default function SymptomChecker(){
  const [input,setInput] = useState('')
  const [history,setHistory] = useState(()=>JSON.parse(localStorage.getItem('symp_hist')||'[]'))
  const [result,setResult] = useState(null)

  const run = ()=>{
    const tokens = input.split(/[,.;\n]/).map(t=>t.trim()).filter(Boolean)
    const r = simplePredict(tokens)
    setResult(r)
    const entry = {q:input, r, at: new Date().toISOString()}
    const nh = [entry, ...history].slice(0,10)
    setHistory(nh)
    localStorage.setItem('symp_hist', JSON.stringify(nh))
  }

  return (
    <div>
      <div className="card">
        <h3>Symptom Checker</h3>
        <div className="small">Enter symptoms or complaints (e.g., "fever, cough, sore throat")</div>
        <div className="form-row" style={{marginTop:12}}>
          <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Describe symptoms..." />
          <button className="primary" onClick={run}>Analyze</button>
        </div>
        {result && <div style={{marginTop:12}} className="card">
          <div><strong>Prediction:</strong> {result.disease}</div>
          <div className="small">Confidence: {(result.prob*100).toFixed(0)}%</div>
        </div>}
      </div>

      <div style={{marginTop:12}} className="card">
        <h3>Previous Analyses</h3>
        <div className="list">
          {history.length===0 && <div className="small">No history yet.</div>}
          {history.map((h,idx)=>(
            <div className="record" key={idx}>
              <div style={{fontWeight:700}}>{h.r.disease} <span className="small" style={{float:'right'}}>{new Date(h.at).toLocaleString()}</span></div>
              <div className="small">{h.q}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
