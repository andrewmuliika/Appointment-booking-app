# Smart Health — Frontend (React + Vite + Tailwind)

This is a frontend scaffold for a Health Clinic Appointment Booking application.
It expects a backend API at `VITE_API_BASE` (defaults to `/api`).

## How to run (locally)
1. Install Node.js (>=18 recommended).
2. In this folder run:
   - `npm install`
   - `npm run dev`
3. Open http://localhost:5173

## API expectations
- `GET  /api/doctors` -> returns `[{ id, name, specialty }]`
- `GET  /api/slots?doctorId=...&date=YYYY-MM-DD` -> returns `["09:00","09:20", ...]`
- `POST /api/appointments` -> accepts `{ patientName, doctorId, date, slot }`, returns created appointment `{ id, reference }`
- `GET  /api/appointments/mine` -> returns list of user's appointments
- `DELETE /api/appointments/:id` -> cancels appointment

See `blueprint.md` for system design and backend blueprint.

