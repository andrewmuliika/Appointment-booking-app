import React, { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_BASE || '/api'

export default function Dashboard(){
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    fetch(`${API}/appointments/mine`)
      .then(r => r.ok ? r.json() : Promise.reject('Failed'))
      .then(data => setAppointments(data))
      .catch(err => setError(err.toString()))
      .finally(()=>setLoading(false))
  },[])

  async function cancel(id){
    if(!confirm('Cancel appointment?')) return
    try{
      const res = await fetch(`${API}/appointments/${id}`, { method:'DELETE' })
      if(!res.ok) throw new Error('Cancel failed')
      setAppointments(a => a.filter(x => x.id !== id))
    }catch(err){
      alert('Could not cancel: '+err.message)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Appointments</h2>
      <div className="grid gap-4">
        {loading && <div className="text-gray-500">Loading...</div>}
        {error && <div className="text-red-600">{error}</div>}
        {!loading && !appointments.length && <div className="bg-white p-4 rounded shadow">No upcoming appointments.</div>}
        {!loading && appointments.map(a => (
          <div key={a.id} className="bg-white p-4 rounded shadow flex items-start justify-between">
            <div>
              <div className="font-semibold">{a.patientName} — {a.doctorName}</div>
              <div className="text-sm text-gray-600">{a.date} · {a.slot}</div>
              <div className="text-sm text-gray-500">Ref: {a.reference || a.id}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button onClick={()=>cancel(a.id)} className="px-3 py-1 rounded border">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
