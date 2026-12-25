import React, {useState} from 'react'

export default function Booking(){
  const [form, setForm] = useState({name:'',phone:'',date:'',time:'',reason:''})
  const [saved, setSaved] = useState(null)

  const submit = ()=>{
    if(!form.name || !form.phone || !form.date) { alert('Please fill name, phone and date'); return }
    const list = JSON.parse(localStorage.getItem('bookings')||'[]')
    const entry = {...form, id:Date.now()}
    list.unshift(entry)
    localStorage.setItem('bookings', JSON.stringify(list))
    setSaved('Booking saved locally. (Demo)')
    setForm({name:'',phone:'',date:'',time:'',reason:''})
  }

  const bookings = JSON.parse(localStorage.getItem('bookings')||'[]')

  return (
    <div>
      <div className="card">
        <h3>Teleconsult Booking</h3>
        <div className="small">Book a remote appointment with a doctor</div>
        <div style={{marginTop:12}}>
          <div className="form-row">
            <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          </div>
          <div className="form-row" style={{marginTop:8}}>
            <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
            <input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} />
          </div>
          <div style={{marginTop:8}}>
            <textarea placeholder="Reason for consultation" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} rows={3} />
          </div>
          <div style={{marginTop:8}}>
            <button className="primary" onClick={submit}>Book</button>
          </div>
          {saved && <div className="small" style={{marginTop:8}}>{saved}</div>}
        </div>
      </div>

      <div style={{marginTop:12}} className="card">
        <h3>Upcoming Bookings</h3>
        <div className="list">
          {bookings.length===0 && <div className="small">No upcoming bookings</div>}
          {bookings.map(b=>(
            <div className="record" key={b.id}>
              <div style={{fontWeight:700}}>{b.name} <span className="small" style={{float:'right'}}>{b.date} {b.time}</span></div>
              <div className="small">{b.reason}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
