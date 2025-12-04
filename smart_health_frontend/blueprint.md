# Blueprint — Smart Health Clinic Appointment System

## Overview
Frontend: React + Vite + Tailwind (this repo)
Backend: REST API (existing) — expects JSON endpoints below.
Database: Relational (Postgres / MySQL). Use transactions and indexes.

## Core entities (DB schema)
- doctors(id PK, name, specialty, bio, created_at)
- patients(id PK, name, phone, email, created_at)
- appointments(id PK, patient_id FK, doctor_id FK, date DATE, slot TIME, status ENUM('booked','cancelled','completed'), reference VARCHAR unique, created_at, updated_at)
- slots(id PK, doctor_id FK, date DATE, time TIME, is_available BOOLEAN)

## Key API endpoints (REST)
- GET /doctors
- GET /slots?doctorId=&date=
- POST /appointments  (body: patientName, doctorId, date, slot) -> create appointment
  Backend responsibilities:
    - Validate doctor exists
    - Validate slot available (transactional lock to avoid race conditions)
    - Create patient record if needed
    - Create appointment with unique reference
    - Optionally send confirmation (email/SMS) via background job
- GET /appointments/mine  (requires session or token)
- DELETE /appointments/:id  (only patient who owns it can cancel)

## Concurrency and double-booking prevention
Use a DB transaction and either:
- mark the slot as reserved with a unique constraint, or
- insert appointment row with unique index on (doctor_id, date, slot) and catch duplicate key errors.

## Authentication
- Simple token-based (JWT) or cookie session
- For MVP, you can use a lightweight OTP via phone number or a basic email login.

## Background jobs
- Send reminders (cron or queue, e.g., 24 hours and 1 hour before)
- Retry failed notifications

## Deployment notes
- Serve frontend as static site (Vite build) behind CDN
- Backend: containerized (Docker), set environment variables for DB and notification providers
- Use HTTPS and proper CORS config (allow origin of frontend)

## Monitoring
- Log booking errors, duplicate attempts
- Keep metrics for booked/cancelled ratio, daily bookings per doctor

