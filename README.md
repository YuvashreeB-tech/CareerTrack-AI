# 🚀 CareerTrack AI – AI-Powered Job Application Tracker

CareerTrack AI is a full-stack web application that helps job seekers manage their job applications and analyze their resumes using Artificial Intelligence.

🌐 **Live Demo:** https://careertrack-ai-liard.vercel.app/

💻 **GitHub Repository:** https://github.com/YuvashreeB-tech/CareerTrack-AI

## ✨ Features

- **Job Application Management:** Add, view, update and delete job applications.
- **Application Status Tracking:** Track applications by status.
- **AI Resume Analyzer:** Analyze your resume against a job description using Google Gemini AI.
- **PDF Resume Upload:** Upload a PDF resume and extract its text automatically.
- **Resume Match Score:** View an estimated match score and AI-generated suggestions.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Markdown

**Backend**
- Node.js
- Express.js
- REST API
- Multer
- pdf-parse

**Database**
- MongoDB Atlas
- Mongoose

**AI Integration**
- Google Gemini API

**Deployment**
- Vercel – Frontend
- Render – Backend

## 📁 Project Structure

```text
CareerTrack-AI/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YuvashreeB-tech/CareerTrack-AI.git
cd CareerTrack-AI
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
node server.js
```

Backend runs at: `http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 🔄 How It Works

1. Add your job applications with company and role details.
2. Track application progress and update statuses.
3. Upload your resume as a PDF.
4. Enter the job description you want to apply for.
5. Let Gemini AI analyze your resume.
6. Review the match score and AI-generated feedback.

## 🔮 Future Improvements

- User authentication and individual dashboards.
- Application deadline reminders.
- Email notifications.
- Job recommendations based on resume skills.
- Advanced application analytics.

## 👩‍💻 Author

**Yuvashree B**

GitHub: https://github.com/YuvashreeB-tech

---

*Built as a full-stack project to simplify job application tracking and AI-powered resume analysis.*
