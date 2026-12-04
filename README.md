# MERN Job Portal

A full-stack Job Portal web application built with the MERN Stack (MongoDB, Express.js, React, Node.js), Tailwind CSS, and shadcn/ui. It connects job seekers (Students) with recruiters through role-based authentication, job postings, and application management.

## Features

- Role-Based Authentication: Separate signup and login flows for Students (Job Seekers) and Recruiters using JWT and HTTP-only cookies.
- Profile Management & File Uploads: Users can update their profile details, skills, resume, and upload profile pictures (powered by Multer / Cloudinary).
- Job Search & Filtering: Browse available job listings and filter opportunities by role, location, or keywords.
- Recruiter Dashboard: Recruiters can register companies, post new job openings, and manage incoming applicants.
- Application Tracking: Students can apply to jobs in one click and track their application status.
- Responsive UI: Modern, mobile-friendly interface styled with Tailwind CSS and shadcn/ui components.

## Tech Stack

- Frontend: React.js, Redux Toolkit / Context API, React Router, Tailwind CSS, shadcn/ui
- Backend: Node.js, Express.js, RESTful APIs
- Database: MongoDB, Mongoose
- Authentication & Storage: JWT (JSON Web Tokens), bcryptjs, Multer / Cloudinary

## Installation & Local Setup

1. Clone the repository:
git clone https://github.com/Shivam-kanakiya/MERN-Job-Portal.git
cd MERN-Job-Portal

2. Install backend dependencies:
cd backend
npm install

3. Configure environment variables:
Create a .env file inside the backend folder and add:
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

4. Run the backend server:
npm run dev

5. Install & run the frontend:
cd ../frontend
npm install
npm run dev

## Author

Shivam Kanakiya
GitHub: https://github.com/Shivam-kanakiya
LinkedIn: https://www.linkedin.com/in/shivam-kanakiya/
