import React, { useEffect, useState } from 'react'

function fetchJSON(url){
  return fetch(url).then(r => {
    if(!r.ok) throw new Error('Network error')
    return r.json()
  })
}

export default function Book(){
  const API = import.meta.env.VITE_API_BASE || '/api'
  const [doctors, setDoctors] = useState([])
  const [form, setForm] = useState({ patientName:'', doctorId:'', date:'', slot:'' })
  const [slots, setSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(()=>{
    fetchJSON(`${API}/doctors`).then(setDoctors).catch(()=>setDoctors([]))
  },[])

  useEffect(()=>{
    if(form.doctorId && form.date){
      setLoadingSlots(true); setSlots([])
      fetchJSON(`${API}/slots?doctorId=${form.doctorId}&date=${form.date}`)
        .then(data => setSlots(data))
        .catch(()=>setSlots([]))
        .finally(()=>setLoadingSlots(false))
    } else {
      setSlots([])
    }
  },[form.doctorId, form.date])

  function handleChange(e){
    const { name, value } = e.target
    setForm(f => ({...f, [name]: value }))
  }

  async function handleSubmit(e){
    e.preventDefault()
    setMessage(null)
    try{
      const res = await fetch(`${API}/appointments`, {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      })
      if(!res.ok) throw new Error('Failed to create')
      const data = await res.json()
      setMessage({ type:'success', text:'Appointment booked! Reference: '+(data.reference || data.id || '') })
      setForm({ patientName:'', doctorId:'', date:'', slot:'' })
      setSlots([])
    }catch(err){
      setMessage({ type:'error', text: err.message || 'Booking failed' })
    }
  }

  return (
    <div className="max-w-2xl mx-auto grid gap-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-2">Book an Appointment</h2>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <label className="flex flex-col">
            <span className="text-sm font-medium">Patient name</span>
            <input name="patientName" value={form.patientName} onChange={handleChange} required className="mt-1 p-2 border rounded" placeholder="Full name"/>
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium">Choose doctor</span>
            <select name="doctorId" value={form.doctorId} onChange={handleChange} required className="mt-1 p-2 border rounded">
              <option value="">-- select doctor --</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="text-sm font-medium">Date</span>
              <input type="date" name="date" value={form.date} onChange={handleChange} required className="mt-1 p-2 border rounded"/>
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium">Available slot</span>
              <div className="mt-1">
                {loadingSlots ? <div className="p-2 text-sm text-gray-500">Loading slots...</div> : (
                  <select name="slot" value={form.slot} onChange={handleChange} required className="p-2 border rounded w-full">
                    <option value="">-- select slot --</option>
                    {slots.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                )}
              </div>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded">Confirm booking</button>
            <button type="button" onClick={()=>setForm({ patientName:'', doctorId:'', date:'', slot:'' })} className="px-3 py-2 rounded border">Reset</button>
          </div>
        </form>

        {message && (
          <div className={`mt-4 p-3 rounded ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">How it works</h3>
        <ol className="list-decimal list-inside text-sm text-gray-600">
          <li>Choose a doctor and date — available slots are fetched from the backend.</li>
          <li>Pick a slot and confirm. Backend should validate double-booking and return a booking reference.</li>
          <li>Check your bookings on the My Appointments page.</li>
        </ol>
      </div>
    </div>
  )
}
