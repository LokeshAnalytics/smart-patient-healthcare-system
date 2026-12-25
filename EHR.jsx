import React, {useState} from 'react'

const SAMPLE = [
  {id:1,title:'Blood Test', date:'2025-10-22', notes:'All values within normal limits.'},
  {id:2,title:'Chest X-Ray', date:'2025-09-10', notes:'No active consolidation.'},
  {id:3,title:'BP Report', date:'2025-11-04', notes:'BP controlled with medications.'},
]

export default function EHR(){
  const [records, setRecords] = useState(()=>JSON.parse(localStorage.getItem('ehr_demo')) || SAMPLE)
  const [upload, setUpload] = useState(null)

  function handleFile(e){
    const f = e.target.files[0]
    if(!f) return
    const r = {id: Date.now(), title: f.name, date: new Date().toISOString().slice(0,10), notes: 'Uploaded report (mock)'}
    const nr = [r, ...records]
    setRecords(nr)
    localStorage.setItem('ehr_demo', JSON.stringify(nr))
    setUpload('Uploaded: ' + f.name)
  }

  return (
    <div>
      <div className="card">
        <h3>Electronic Health Records</h3>
        <div className="small">View and upload medical reports</div>
        <div className="form-row" style={{marginTop:12}}>
          <input type="file" onChange={handleFile} />
        </div>
        {upload && <div className="small" style={{marginTop:8}}>{upload}</div>}
      </div>

      <div style={{marginTop:12}} className="card">
        <h3>Your Records</h3>
        <div className="list">
          {records.map(r=>(
            <div className="record" key={r.id}>
              <div style={{fontWeight:700}}>{r.title} <span className="small" style={{float:'right'}}>{r.date}</span></div>
              <div className="small">{r.notes}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
