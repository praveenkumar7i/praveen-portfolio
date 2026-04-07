# Portfolio Setup Guide

Welcome to your production-ready MERN portfolio! This guide will walk you through the essential configurations and customizations for your website.

## 1. How to Add Profile Image

1. Add your profile picture to the frontend public folder:
   `frontend/public/profile.jpg`
2. The website will automatically detect and display it. If the image is not found, it will gracefully fallback to the placeholder "P".

## 2. How to Add Project Images

1. Inside the frontend public directory, there is a projects folder (or create one):
   `frontend/public/projects/`
2. Add images for your projects named exactly as the first word of your project title in your MongoDB database.
   - For example: if the project is "Yojana Saathi – AI Government Scheme Assistant", name the image `Yojana.png`.
   - If the project is "PAYKARO – Payroll Management System", name the image `PAYKARO.png`.
3. The project cards will automatically apply a zoom-on-hover effect and gradient overlay to these images.

## 3. How to Update Resume

1. Place your latest resume in the frontend public folder:
   `frontend/public/resume.pdf`
2. The "Download Resume" button on the Hero section links directly to this file.

## 4. How to Change Project Links

1. To update your backend database with new project links, open:
   `backend/seed.js`
2. Modify the `projectsData` array with your latest project details, GitHub links, and live links.
3. Run the following command from the `backend/` directory to update MongoDB with your new links:
   `npm run seed` or `node seed.js` (Ensure your MongoDB service is running).

## 5. How to Configure Email

The contact form now uses Nodemailer to send emails directly to you.
1. Open the `backend/.env` file.
2. Add the following environment variables:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```
   *(Note: Make sure to use an App Password instead of your regular password if using Gmail. You can generate this from your Google Account settings -> Security -> App Passwords)*
3. Restart your backend server. Now, all contact form submissions will be emailed to `EMAIL_USER`.

## 6. Folder Structure Explanation

- **`/frontend/`**: Contains the React application using Vite.
  - `src/components/`: Reusable UI elements (Hero, About, Projects, etc.).
  - `public/`: Static assets like images (`profile.jpg`, `projects/` folder) and your resume.
- **`/backend/`**: Node.js & Express server handling the API.
  - `models/`: Mongoose schemas for MongoDB (Projects, Skills, Contact).
  - `routes/`: API endpoints (`/api/contact`, `/api/projects`).
  - `.env`: Environment variables like DB connection string and Email credentials.
  - `seed.js`: Script to easily populate the database with static portfolio data.
