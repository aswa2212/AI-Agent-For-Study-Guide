# 🚀 START HERE - AI Study Guide Setup

## 👋 Welcome!

You're about to set up a complete **Generative AI Study Guide** application that transforms lecture PDFs into interactive study materials with multi-language chat support!

---

## ⚡ Quick Setup (5 Steps)

### 1️⃣ Get Your API Key (2 minutes)
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. **Copy the key** (looks like: `AIzaSy...`)

### 2️⃣ Create .env File (1 minute)
1. Open `backend` folder
2. Create a file named `.env` (note the dot!)
3. Add these two lines:
   ```
   GEMINI_API_KEY=paste_your_key_here
   JWT_SECRET=hackathon-secret-key-2024
   ```
4. Save the file

### 3️⃣ Install Backend (3 minutes)
Open Command Prompt in `backend` folder:
```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 4️⃣ Install Frontend (3 minutes)
Open Command Prompt in `frontend` folder:
```bash
npm install
```

### 5️⃣ Run the App (30 seconds)
**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Open browser:** http://localhost:5173

---

## 🎯 Quick Test

1. Click **"Student Demo"** button
2. Login with auto-filled credentials
3. You'll see the student dashboard!

To test upload:
1. Logout → Click **"Faculty Demo"**
2. Upload any educational PDF
3. Wait 30-60 seconds
4. See AI-generated materials!

---

## 📚 Documentation Guide

| File | Purpose | When to Read |
|------|---------|--------------|
| **START_HERE.md** | Quick setup (this file) | **Read first!** |
| **ENV_SETUP_INSTRUCTIONS.txt** | Detailed setup steps | If you get stuck |
| **QUICK_REFERENCE.md** | Commands & troubleshooting | Keep handy during demo |
| **DEMO_GUIDE.md** | 5-minute presentation script | Before presenting |
| **TESTING_CHECKLIST.md** | Complete QA checklist | Before demo |
| **README.md** | Project overview | For understanding features |
| **SETUP.md** | Installation guide | Alternative setup guide |
| **ARCHITECTURE.md** | Technical deep-dive | For technical questions |
| **PROJECT_SUMMARY.md** | Complete project info | For comprehensive overview |

---

## 🎬 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **Faculty** | faculty@college.edu | faculty123 |
| **Student** | student@college.edu | student123 |

---

## ✨ Key Features to Demo

1. **Faculty Upload** (2 min)
   - Upload PDF → AI generates summary + flashcards in 30s

2. **Student Summary** (30s)
   - View AI-generated study notes

3. **Flashcards** (30s)
   - Interactive flip cards with animations

4. **Multi-Language Chat** (2 min) ⭐ **MAIN FEATURE**
   - Chat in English, Tamil, Hindi, Malayalam
   - Context-aware responses

---

## 🆘 Common Issues

### "GEMINI_API_KEY not found"
→ Create `.env` file in `backend` folder with your API key

### "Port already in use"
→ Close other programs or change port

### "Module not found"
→ Activate venv: `venv\Scripts\activate`
→ Reinstall: `pip install -r requirements.txt`

### PDF upload fails
→ Use text-based PDF (not scanned)
→ Check size < 10MB
→ Ensure not password-protected

---

## 📁 Project Structure

```
hackathon/
├── 📄 START_HERE.md              ← You are here!
├── 📄 README.md                   ← Project overview
├── 📄 QUICK_REFERENCE.md          ← Cheat sheet
├── 📄 DEMO_GUIDE.md               ← Presentation guide
├── 📄 TESTING_CHECKLIST.md        ← QA checklist
├── 📄 ENV_SETUP_INSTRUCTIONS.txt  ← Detailed setup
├── 📄 ARCHITECTURE.md             ← Technical docs
├── 📄 PROJECT_SUMMARY.md          ← Complete summary
│
├── 🐍 backend/
│   ├── main.py                    ← FastAPI server
│   ├── auth.py                    ← Authentication
│   ├── pdf_processor.py           ← PDF handling
│   ├── ai_service.py              ← Gemini AI
│   ├── file_storage.py            ← File utilities
│   ├── requirements.txt           ← Python packages
│   ├── .env                       ← API keys (create this!)
│   └── data/
│       ├── users.json             ← Demo accounts
│       ├── uploads/               ← PDFs + generated content
│       └── temp/                  ← Temporary files
│
├── ⚛️ frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx          ← Login page
│   │   │   ├── FacultyDashboard.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── Flashcards.jsx     ← Interactive cards
│   │   │   └── ChatInterface.jsx  ← Multi-language chat
│   │   ├── App.jsx                ← Main app
│   │   └── api.js                 ← API client
│   ├── package.json               ← Node packages
│   └── index.html
│
└── 🚀 Quick Start Scripts
    ├── start-backend.bat          ← Double-click to run backend
    └── start-frontend.bat         ← Double-click to run frontend
```

---

## 🎯 What Makes This Special?

### 🌟 Unique Features
- ✅ **Multi-language AI chat** (English, Tamil, Hindi, Malayalam)
- ✅ **30-second generation** from PDF to full study guide
- ✅ **No database** required - file-based system
- ✅ **Context-aware** AI - answers only from lecture content

### 🏆 Perfect for Hackathon
- ✅ Fast to set up (10 minutes)
- ✅ Easy to demo (5 minutes)
- ✅ Impressive features (multi-language!)
- ✅ Production-ready code
- ✅ Complete documentation

---

## 📊 Tech Stack

**Backend:** Python, FastAPI, Google Gemini AI, pdfplumber
**Frontend:** React, Vite, Tailwind CSS, Axios
**Storage:** File-based (JSON + folders)
**Auth:** JWT with bcrypt

---

## 🎓 Learning Path

### Beginner? Start here:
1. Read **START_HERE.md** (this file)
2. Follow **ENV_SETUP_INSTRUCTIONS.txt**
3. Test with demo accounts
4. Read **QUICK_REFERENCE.md**

### Ready to demo? Read:
1. **DEMO_GUIDE.md** - Presentation script
2. **TESTING_CHECKLIST.md** - Test everything
3. Practice the 5-minute demo

### Want technical details? Read:
1. **ARCHITECTURE.md** - System design
2. **PROJECT_SUMMARY.md** - Complete overview
3. Review the code comments

---

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Get API key | 2 min |
| Setup backend | 5 min |
| Setup frontend | 5 min |
| First test | 5 min |
| Read demo guide | 10 min |
| Practice demo | 15 min |
| **Total** | **~45 min** |

---

## ✅ Pre-Demo Checklist

Before your presentation:

- [ ] Backend running (http://localhost:8000)
- [ ] Frontend running (http://localhost:5173)
- [ ] Can login as faculty
- [ ] Can login as student
- [ ] Uploaded at least 1 PDF
- [ ] Tested chat in 2+ languages
- [ ] Have backup PDF ready
- [ ] Read DEMO_GUIDE.md
- [ ] Practiced 5-minute demo
- [ ] Screenshots taken (backup)

---

## 🎤 5-Minute Demo Script

**0:00-0:30** - Login & Overview
- Show login page
- "Two user types: Faculty and Student"
- Login as Faculty

**0:30-2:30** - Faculty Upload
- Fill form: Computer_Science, Semester_3, Data_Structures, Unit_1
- Upload PDF
- "AI extracts text, generates summary and flashcards"
- Show success message

**2:30-3:00** - Student Summary
- Logout, login as Student
- Navigate to uploaded material
- Show AI-generated summary

**3:00-3:30** - Flashcards
- Click Flashcards tab
- Flip a card
- "Interactive learning"

**3:30-5:00** - Multi-Language Chat ⭐
- Click Chat tab
- English: "Explain the main concepts"
- **Tamil:** "இது எப்படி வேலை செய்கிறது?"
- **Hindi:** "उदाहरण दें"
- "Context-aware, works in 4 languages!"

---

## 💡 Pro Tips

### For Setup:
- ✅ Use the batch files (`start-backend.bat`, `start-frontend.bat`)
- ✅ Keep both terminals open during demo
- ✅ Test API key before demo day

### For Demo:
- ✅ Emphasize the multi-language feature (unique!)
- ✅ Show the file structure (no database!)
- ✅ Mention 30-second generation time
- ✅ Have screenshots as backup

### For Questions:
- ✅ Know your tech stack
- ✅ Explain the file-based approach
- ✅ Discuss scalability (can add DB later)
- ✅ Mention future features

---

## 🆘 Need Help?

### During Setup:
1. Read **ENV_SETUP_INSTRUCTIONS.txt**
2. Check **QUICK_REFERENCE.md** troubleshooting
3. Look at terminal error messages
4. Check browser console (F12)

### During Demo:
1. Stay calm!
2. Use screenshots if app breaks
3. Explain the architecture instead
4. Show the code

### Technical Questions:
1. Refer to **ARCHITECTURE.md**
2. Explain the file structure
3. Discuss the AI prompts
4. Talk about future plans

---

## 🎉 You're Ready!

You now have:
- ✅ Complete working application
- ✅ Comprehensive documentation
- ✅ Demo script and checklist
- ✅ Troubleshooting guides
- ✅ Quick reference cards

**Next Steps:**
1. ⚡ Complete the 5-step setup above
2. 🧪 Test all features
3. 📖 Read DEMO_GUIDE.md
4. 🎯 Practice your presentation
5. 🏆 Win the hackathon!

---

## 📞 Important Links

- **Gemini API:** https://makersuite.google.com/app/apikey
- **FastAPI Docs:** https://fastapi.tiangolo.com/
- **React Docs:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/

---

## 🌟 Final Words

This is a **production-ready MVP** built specifically for hackathons:
- Fast to set up ⚡
- Easy to demo 🎬
- Impressive features ✨
- Real-world impact 🌍

The **multi-language chat** is your killer feature - make sure to emphasize it!

**Good luck, and have fun! 🚀**

---

**Questions? Check the other documentation files!**

**Ready to start? Follow the 5 steps at the top! ⬆️**
