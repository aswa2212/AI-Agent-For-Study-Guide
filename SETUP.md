# 🚀 Quick Setup Guide

## Step 1: Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

## Step 2: Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
# Copy .env.example to .env and add your API key
copy .env.example .env

# Edit .env file and replace:
# GEMINI_API_KEY=your_gemini_api_key_here
# with your actual API key
```

**Edit the `.env` file:**
```
GEMINI_API_KEY=YOUR_ACTUAL_API_KEY_HERE
JWT_SECRET=hackathon-secret-key-2024
```

## Step 3: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

## Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate  # On Windows
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Step 5: Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

## Demo Accounts

**Faculty:**
- Email: `faculty@college.edu`
- Password: `faculty123`

**Student:**
- Email: `student@college.edu`
- Password: `student123`

## Testing the Application

### As Faculty:
1. Login with faculty credentials
2. Upload a PDF (any educational PDF, max 10MB)
3. Fill in: Department, Semester, Subject, Unit
4. Click "Upload & Generate Materials"
5. Wait 30-60 seconds for AI processing
6. View generated summary and flashcards

### As Student:
1. Login with student credentials
2. Select the material you want to study
3. View Summary, Flashcards, or Chat
4. Try chatting in different languages!

## Troubleshooting

### "GEMINI_API_KEY not found"
- Make sure you created the `.env` file in the `backend` folder
- Check that your API key is correct
- Restart the backend server after adding the key

### "Module not found" errors
- Make sure you activated the virtual environment
- Run `pip install -r requirements.txt` again

### CORS errors
- Make sure backend is running on port 8000
- Make sure frontend is running on port 5173

### PDF extraction fails
- Try a different PDF (text-based, not scanned images)
- Make sure PDF is not password-protected
- Check file size (must be under 10MB)

## Project Structure

```
hackathon/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── auth.py              # Authentication
│   ├── pdf_processor.py     # PDF handling
│   ├── ai_service.py        # Gemini AI
│   ├── file_storage.py      # File utilities
│   ├── requirements.txt
│   ├── .env                 # Your API keys (create this!)
│   └── data/                # Auto-created on first run
│       ├── users.json
│       ├── uploads/
│       └── temp/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── api.js
│   ├── package.json
│   └── index.html
└── README.md
```

## Next Steps

1. ✅ Get your Gemini API key
2. ✅ Setup backend and frontend
3. ✅ Run both servers
4. ✅ Login and test upload
5. ✅ Try the multi-language chat!

## Need Help?

- Check the API documentation at http://localhost:8000/docs
- Review the console logs for errors
- Make sure all dependencies are installed

---

**Built for hackathon MVP - Fast, Simple, Effective! 🏆**
