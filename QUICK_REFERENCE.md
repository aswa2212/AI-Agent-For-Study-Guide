# 🚀 Quick Reference Card

## Start Commands

```bash
# Backend (Terminal 1)
cd backend
venv\Scripts\activate
uvicorn main:app --reload --port 8000

# Frontend (Terminal 2)
cd frontend
npm run dev
```

**Or use the batch files:**
- Double-click `start-backend.bat`
- Double-click `start-frontend.bat`

## URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Faculty | faculty@college.edu | faculty123 |
| Student | student@college.edu | student123 |

## Sample Upload Data

```
Department: Computer_Science
Semester: Semester_3
Subject: Data_Structures
Unit: Unit_1
File: [Any educational PDF, max 10MB]
```

## Multi-Language Chat Examples

| Language | Example Question |
|----------|------------------|
| 🇬🇧 English | "Explain the main concepts in simple terms" |
| 🇮🇳 Tamil | "இதை எளிமையாக விளக்கவும்" |
| 🇮🇳 Hindi | "मुख्य अवधारणाओं को समझाएं" |
| 🇮🇳 Malayalam | "പ്രധാന ആശയങ്ങൾ വിശദീകരിക്കുക" |

## Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "GEMINI_API_KEY not found" | Create `.env` file in backend folder with your API key |
| Port already in use | Change port in command or kill existing process |
| Module not found | Activate venv and run `pip install -r requirements.txt` |
| CORS error | Ensure backend is on port 8000, frontend on 5173 |
| PDF extraction fails | Use text-based PDF, not scanned image |

## File Structure

```
hackathon/
├── backend/
│   ├── main.py           # FastAPI app
│   ├── auth.py           # JWT authentication
│   ├── pdf_processor.py  # PDF text extraction
│   ├── ai_service.py     # Gemini AI integration
│   ├── file_storage.py   # File utilities
│   ├── .env              # API keys (CREATE THIS!)
│   └── data/
│       ├── users.json    # Demo accounts
│       ├── uploads/      # PDFs and generated content
│       └── temp/         # Temporary files
├── frontend/
│   └── src/
│       ├── components/   # React components
│       ├── App.jsx       # Main app
│       └── api.js        # API calls
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Faculty
- `POST /api/faculty/upload` - Upload PDF
- `GET /api/faculty/materials` - List materials

### Student
- `GET /api/student/structure` - Get material tree
- `GET /api/student/materials` - Get specific material
- `POST /api/student/chat` - Send chat message
- `GET /api/student/chat-history` - Get chat history
- `DELETE /api/student/chat-history` - Clear history

## Tech Stack

**Backend:**
- Python 3.10+
- FastAPI
- Google Gemini API
- pdfplumber
- JWT authentication

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Lucide Icons
- Axios

## Key Features

✅ **Faculty Portal**
- Upload PDFs
- Auto-generate summaries
- Auto-generate flashcards

✅ **Student Portal**
- View AI summaries
- Interactive flashcards
- Multi-language chat

✅ **Unique Selling Point**
- Chat with PDF content in 4 languages
- Context-aware AI responses
- No database required

## Performance Targets

- PDF Upload: <5 seconds
- AI Generation: <60 seconds
- Chat Response: <10 seconds
- Page Load: <2 seconds

## Demo Flow (5 min)

1. **Login** (30s) - Show both account types
2. **Faculty Upload** (2min) - Upload PDF, show AI processing
3. **Student View** (2.5min)
   - Summary tab
   - Flashcards tab
   - **Chat tab** (focus here!) - Show all 4 languages

## Troubleshooting Commands

```bash
# Check if ports are in use
netstat -ano | findstr :8000
netstat -ano | findstr :5173

# Kill process by PID
taskkill /PID <pid> /F

# Reinstall backend dependencies
pip install --force-reinstall -r requirements.txt

# Reinstall frontend dependencies
rm -rf node_modules package-lock.json
npm install

# Check Python version
python --version

# Check Node version
node --version
```

## Environment Variables

**backend/.env:**
```
GEMINI_API_KEY=your_actual_api_key_here
JWT_SECRET=hackathon-secret-key-2024
```

## Important Notes

⚠️ **Before Demo:**
- Test Gemini API key
- Have sample PDF ready
- Clear browser cache
- Close unnecessary tabs

⚠️ **During Demo:**
- Emphasize multi-language chat
- Show file structure
- Mention no database needed
- Highlight 30-second generation

⚠️ **If Something Breaks:**
- Have screenshots ready
- Show code instead
- Explain architecture
- Stay calm and confident

## Contact & Resources

- **Gemini API:** https://makersuite.google.com/app/apikey
- **FastAPI Docs:** https://fastapi.tiangolo.com/
- **React Docs:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/

---

**Print this and keep it handy during the hackathon! 📋**
