# AI Curriculum Architect 🚀

AI Curriculum Architect is a next-generation adaptive learning system that leverages Artificial Intelligence to generate personalized learning roadmaps, deep-dive content, and interactive quizzes.

## ✨ Key Features

- **Personalized Roadmap Generation**: Uses Gemini 2.0 Flash to create structured learning paths based on your level and goals.
- **Deep-Dive Learning Modules**: AI-generated educational content tailored to each topic in your roadmap (powered by Groq Llama 3).
- **Interactive Quizzes**: Validate your knowledge with 10-question MCQ quizzes. Score 7/10 or higher to unlock the next step in your journey!
- **Progress Tracking**: Visualize your journey with a dynamic dashboard and real-time progress bars.
- **Premium UI/UX**: Aesthetic dark mode design with glassmorphism, mesh gradients, and smooth animations using Framer Motion.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **AI Integration**: Google Gemini API, Groq Cloud API.

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- Node.js installed.
- MongoDB installed and running locally.
- API Keys for **Google Gemini** and **Groq Cloud**.

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add the following:

```env
MONGO_URI=mongodb://localhost:27017/ai-curriculum
PORT=5000
JWT_SECRET=your_secure_jwt_key
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

Run the backend server:

```bash
npm start
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Run the frontend development server:

```bash
npm run dev
```

---

## 📖 Usage

1. **Register/Login**: Create an account to save your progress.
2. **Setup Your Goal**: Enter the skill you want to learn (e.g., "Full Stack Development").
3. **Explore the Roadmap**: Follow the AI-generated path from Beginner to Advanced.
4. **Learn & Test**: Study the modules and pass the quiz to unlock the next topic!

## 🧪 API Health Check

Verify the backend is running by visiting:
`http://localhost:5000/`

---

Built with ❤️ by AI Curriculum Architect Team.
