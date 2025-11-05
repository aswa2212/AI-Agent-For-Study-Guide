# 🎓 AI Study Guide - Generative AI Educational Platform

A hackathon MVP that enables faculty to upload lecture PDFs and provides students with AI-generated study guides, flashcards, and multi-language chat support.

## ✨ Features

- **Faculty Portal**: Upload PDFs and auto-generate study materials
- **Student Portal**: Access summaries, flashcards, and interactive chat
- **✨ Personalized Flashcards**: Students can generate their own custom flashcards (5-50 cards)
- **Multi-Language Chat**: Support for English, Tamil, Hindi, and Malayalam
- **File-Based Storage**: No database required - simple and reliable
- **AI-Powered**: Uses Google Gemini API for content generation

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment variables
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Run the server
uvicorn main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## 🔐 Demo Accounts

**Faculty Account:**
- Email: `faculty@college.edu`
- Password: `faculty123`

**Student Account:**
- Email: `student@college.edu`
- Password: `student123`

## 📁 Project Structure

```
study-guide-ai/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── auth.py              # JWT authentication
│   ├── pdf_processor.py     # PDF text extraction
│   ├── ai_service.py        # Gemini API integration
│   ├── file_storage.py      # File-based data utilities
│   ├── requirements.txt
│   └── data/
│       ├── users.json       # User credentials
│       ├── uploads/         # PDF storage
│       └── temp/            # Temporary files
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🎯 Usage

### For Faculty

1. Login with faculty credentials
2. Navigate to Upload section
3. Select Department, Semester, Subject, and Unit
4. Upload a PDF (max 10MB)
5. Wait for AI to generate summary and flashcards (~30 seconds)
6. View generated materials

### For Students

1. Login with student credentials
2. Select Department → Semester → Subject → Unit
3. View study materials:
   - **Summary Tab**: AI-generated notes
   - **Flashcards Tab**: Interactive Q&A cards
   - **Chat Tab**: Ask questions in your preferred language

## 🌐 Multi-Language Support

The chat interface supports:
- 🇬🇧 English
- 🇮🇳 தமிழ் (Tamil)
- 🇮🇳 हिंदी (Hindi)
- 🇮🇳 മലയാളം (Malayalam)

Simply select your language from the dropdown and chat naturally!

## 🛠️ Tech Stack

- **Backend**: FastAPI, Python 3.10+
- **Frontend**: React 18, Vite, Tailwind CSS
- **AI**: Google Gemini API (gemini-1.5-flash)
- **PDF Processing**: pdfplumber, PyPDF2
- **Storage**: File-based (JSON + folder structure)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Faculty
- `POST /api/faculty/upload` - Upload PDF and generate materials
- `GET /api/faculty/materials` - List all uploaded materials

### Student
- `GET /api/student/materials` - Get materials by filters
- `POST /api/student/chat` - Chat with PDF content
- `GET /api/student/chat-history` - Get chat history

## 🎨 Features Highlight

### AI-Generated Content
- **Smart Summaries**: Key concepts, definitions, and examples
- **Flashcards**: 10 Q&A pairs per unit
- **Context-Aware Chat**: Answers based on lecture content

### User Experience
- Clean, modern UI with Tailwind CSS
- Responsive design (mobile-friendly)
- Loading states and error handling
- Smooth animations and transitions

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build

# Serve with backend
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🐛 Troubleshooting

**PDF extraction fails:**
- Ensure PDF is not password-protected
- Try a different PDF (some scanned PDFs may not work)

**API errors:**
- Check your Gemini API key in `.env`
- Verify API quota hasn't been exceeded

**CORS errors:**
- Ensure backend is running on port 8000
- Check CORS settings in `main.py`

## 📄 License

MIT License - Built for educational purposes

## 🏆 Hackathon Notes

This is an MVP built for rapid deployment:
- ✅ No database setup required
- ✅ Easy to demo and deploy
- ✅ All data stored in files
- ✅ Works offline after initial generation

## 🤝 Contributing

This is a hackathon project, but contributions are welcome!

---

Built with ❤️ for education | Powered by Google Gemini AI
