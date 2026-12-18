# ClinicO

A doctor appointment booking app with a patient site, an admin and doctor panel, and a REST API.

## Features

- **Patients:** browse doctors by speciality, book and cancel appointments, pay with Stripe or Razorpay, manage a profile
- **Doctors:** view, complete and cancel appointments, see a dashboard, update their profile and availability
- **Admins:** add doctors, manage availability, view and cancel appointments, see a dashboard

## Tech stack

React, Vite, Tailwind CSS, Node.js, Express, MongoDB (Mongoose), JWT, Cloudinary, Stripe, Razorpay

## Run locally

You need Node.js and a running MongoDB.

1. Copy `backend/.env.example` to `backend/.env` and fill in the values.
2. For `frontend` and `admin`, copy `.env.example` to `.env.local` and adjust if needed.
3. Start each app in its own terminal:

```bash
cd backend && npm install && npm run seed && npm start
cd frontend && npm install && npm run dev
cd admin && npm install && npm run dev
```

`npm run seed` adds six sample doctors and does not need Cloudinary. They all use the password `doctor12345`, for example `asha@example.com`. Use it for local development only.

Image uploads need Cloudinary keys, and payments need Stripe or Razorpay keys.

## Team

ClinicO is a team project, originally developed at [satyamgitsat2944/Clinico](https://github.com/satyamgitsat2944/Clinico). The commit history keeps each author's work.

- [satyamgitsat2944](https://github.com/satyamgitsat2944) (Satyam Shahi)
- [SA1024ag](https://github.com/SA1024ag)
- [Akashkrp](https://github.com/Akashkrp) (Akash Kumar Prasad)
- [singhtheking060605](https://github.com/singhtheking060605) (Akash Singh)
- [AmankMeena289](https://github.com/AmankMeena289): sample data script, environment templates and setup documentation
