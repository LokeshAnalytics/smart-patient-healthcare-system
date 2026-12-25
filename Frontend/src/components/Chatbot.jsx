import React, {useState, useEffect, useRef} from 'react'

const RULES = [
  {q: 'hello', a: 'Hello! I am a demo medical assistant. Describe symptoms or ask for booking.'},
  {q: 'fever', a: 'Fever can be due to infection. Monitor temperature and hydrate; consider consulting a doctor if >38°C for 2+ days.'},
  {q: 'cough', a: 'Persistent cough may need evaluation. If you have breathlessness, seek immediate care.'},
  {q: 'book', a: 'To book a teleconsultation, open Teleconsult Booking from the sidebar.'},
]

export default function Chatbot(){
  const [messages, setMessages] = useState(()=>JSON.parse(localStorage.getItem('chat_demo')||'[{"from":"bot","text":"Hi — how can I help?"}]'))
  const [text, setText] = useState('')
  const endRef = useRef()
  useEffect(()=> endRef.current?.scrollIntoView({behavior:'smooth'}),[messages])

  const send = ()=>{
    if(!text.trim()) return
    const user = {from:'user', text}
    const lower = text.toLowerCase()
    const found = RULES.find(r=> lower.includes(r.q))
    const bot = {from:'bot', text: found ? found.a : 'I am a demo assistant. For clinical advice, consult a licensed doctor.'}
    const nm = [...messages, user, bot]
    setMessages(nm)
    localStorage.setItem('chat_demo', JSON.stringify(nm))
    setText('')
  }

  return (
    <div>
      <div className="card" style={{height:400,display:'flex',flexDirection:'column',padding:12}}>
        <div style={{flex:1,overflow:'auto',padding:8}}>
          {messages.map((m,i)=>(
            <div key={i} style={{marginBottom:8, textAlign: m.from==='user'?'right':'left'}}>
              <div style={{display:'inline-block',padding:8,borderRadius:8,background: m.from==='user'?'linear-gradient(90deg,#d1fae5,#bbf7d0)':'rgba(255,255,255,0.03)',color: m.from==='user'?'#021017':'inherit'}}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div style={{display:'flex',gap:8}}>
          <input type="text" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Ask the demo assistant..." onKeyDown={(e)=>{if(e.key==='Enter')send()}} />
          <button className="primary" onClick={send}>Send</button>
        </div>
      </div>

      <div style={{marginTop:12}} className="card">
        <h3>Notes</h3>
        <div className="small">This chatbot is rule-based for demonstration. Replace with an API to connect to an NLP model in production.</div>
      </div>
    </div>
  )
}
