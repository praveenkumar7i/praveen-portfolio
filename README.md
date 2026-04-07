# Praveen Kumar Y - Full Stack Portfolio

Welcome to the premium developer portfolio built with the MERN stack (MongoDB, Express.js, React, Node.js) and styled with Tailwind CSS v4, Framer Motion, and Glassmorphism aesthetics matching top-tier developer platforms.

## Project Structure
- `/frontend`: React + Vite application featuring high-end scroll animations, a custom cursor wrapper, loading sequences, and modular sections.
- `/backend`: Node.js + Express REST API responsible for serving project data, skills data, and securely storing contact form submissions in MongoDB.

## Prerequisites
- **Node.js**: v18 or newer
- **MongoDB**: A running local instance of MongoDB (port 27017) or a MongoDB Atlas URI

## Setup Instructions

### 1. Database Setup
Ensure your local MongoDB instance is running.

Navigate to the backend and populate the database with your resume data:
```bash
cd backend
npm install
node seed.js
```
*Note: This will populate the Skills and Projects collections with the initial data from your resume.*

### 2. Running the Backend
In the `backend` directory, start the Express server:
```bash
npm start
```
*The server will run on `http://localhost:5000`.*

### 3. Running the Frontend
In a separate terminal, navigate to the `frontend` directory:
```bash
cd frontend
npm run dev
```
*The React application will be accessible at `http://localhost:5173`.*

## Customization

### Resume File
Place a `resume.pdf` file in the `frontend/public/` directory so the "Download Resume" button works correctly.

### Modifying Content
- To update your global projects or technical skills, simply navigate to `backend/seed.js`, modify the `skillsData` or `projectsData` arrays, and run `node seed.js` again.
- To update the styling, you can tweak the gradient parameters within `frontend/src/index.css`.

Enjoy your new futuristic portfolio!
