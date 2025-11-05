# ✅ Testing Checklist

## Pre-Demo Testing

### Backend Setup
- [ ] Python 3.10+ installed
- [ ] Virtual environment created
- [ ] All dependencies installed (`pip install -r requirements.txt`)
- [ ] `.env` file created with valid `GEMINI_API_KEY`
- [ ] Backend starts without errors (`uvicorn main:app --reload`)
- [ ] API docs accessible at http://localhost:8000/docs
- [ ] Test API endpoint: http://localhost:8000/api/test-ai returns success

### Frontend Setup
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] Frontend starts without errors (`npm run dev`)
- [ ] No console errors in browser
- [ ] Tailwind CSS styles loading correctly

### File Structure
- [ ] `backend/data/users.json` exists with demo accounts
- [ ] `backend/data/temp/` folder exists
- [ ] `backend/data/uploads/` folder exists (will be created on first upload)

## Functional Testing

### Authentication
- [ ] Login page loads correctly
- [ ] "Faculty Demo" button fills credentials
- [ ] "Student Demo" button fills credentials
- [ ] Faculty login works (faculty@college.edu / faculty123)
- [ ] Student login works (student@college.edu / student123)
- [ ] Invalid credentials show error message
- [ ] Logout works correctly
- [ ] Token persists on page refresh

### Faculty Portal
- [ ] Faculty dashboard loads after login
- [ ] Upload form displays all fields
- [ ] File input accepts only PDF files
- [ ] File size validation works (>10MB shows error)
- [ ] All form fields are required
- [ ] Upload progress shows loading state
- [ ] PDF text extraction works
- [ ] Summary generation completes (~30 seconds)
- [ ] Flashcards generation completes (10 cards)
- [ ] Success message shows with preview
- [ ] Uploaded materials list updates
- [ ] Materials list shows correct metadata

### Student Portal
- [ ] Student dashboard loads after login
- [ ] Department dropdown populates from uploaded materials
- [ ] Semester dropdown updates based on department
- [ ] Subject dropdown updates based on semester
- [ ] Unit input field works
- [ ] Breadcrumb path displays correctly
- [ ] Material loads when all fields selected
- [ ] "Material not found" error shows for invalid selection

### Summary Tab
- [ ] Summary displays with proper formatting
- [ ] Markdown headings render correctly
- [ ] Bullet points display properly
- [ ] Content is readable and well-organized
- [ ] Scrolling works for long summaries

### Flashcards Tab
- [ ] Flashcards load correctly
- [ ] Card count displays (e.g., "Card 1 of 10")
- [ ] Progress bar updates
- [ ] Click to flip animation works
- [ ] Question shows on front (blue)
- [ ] Answer shows on back (green)
- [ ] Previous button works
- [ ] Next button works
- [ ] Shuffle button randomizes cards
- [ ] Card navigation grid works
- [ ] Clicking grid numbers jumps to card

### Chat Tab (CRITICAL - Main Feature)
- [ ] Chat interface loads
- [ ] Language dropdown shows all 4 languages
- [ ] Default language is English
- [ ] Message input field works
- [ ] Send button is disabled when empty
- [ ] Enter key sends message
- [ ] Shift+Enter creates new line
- [ ] User messages appear on right (blue)
- [ ] AI messages appear on left (gray)
- [ ] Loading indicator shows while processing
- [ ] Auto-scroll to latest message works

#### English Chat
- [ ] Question: "What are the main concepts?"
- [ ] Response is relevant to PDF content
- [ ] Response is in English

#### Tamil Chat
- [ ] Switch language to Tamil
- [ ] Question: "இது என்ன?"
- [ ] Response is in Tamil
- [ ] Tamil text displays correctly

#### Hindi Chat
- [ ] Switch language to Hindi
- [ ] Question: "यह क्या है?"
- [ ] Response is in Hindi
- [ ] Hindi text displays correctly

#### Malayalam Chat
- [ ] Switch language to Malayalam
- [ ] Question: "ഇത് എന്താണ്?"
- [ ] Response is in Malayalam
- [ ] Malayalam text displays correctly

#### Chat Features
- [ ] Copy button works on AI messages
- [ ] "Copied!" confirmation shows
- [ ] Clear history button works
- [ ] Confirmation dialog appears before clearing
- [ ] Chat history persists on tab switch
- [ ] Chat history loads on page refresh

### Error Handling
- [ ] Invalid PDF shows error message
- [ ] Password-protected PDF shows error
- [ ] Corrupted PDF shows error
- [ ] Large file (>10MB) shows error
- [ ] Network errors show user-friendly message
- [ ] API errors don't crash the app
- [ ] 401 errors redirect to login

## Performance Testing

- [ ] PDF upload completes in <5 seconds
- [ ] AI summary generation completes in <60 seconds
- [ ] Flashcard generation completes in <60 seconds
- [ ] Chat responses arrive in <10 seconds
- [ ] Page loads are smooth (no lag)
- [ ] No memory leaks (check browser DevTools)

## UI/UX Testing

- [ ] All buttons have hover effects
- [ ] Loading states are clear
- [ ] Error messages are readable
- [ ] Success messages are encouraging
- [ ] Colors are consistent (blue primary theme)
- [ ] Icons are appropriate and clear
- [ ] Spacing and padding look good
- [ ] No text overflow issues
- [ ] Responsive on different screen sizes

## Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Safari (if available)

## Edge Cases

- [ ] Very long PDF (50+ pages)
- [ ] PDF with images only (should fail gracefully)
- [ ] PDF with special characters
- [ ] Very long chat messages
- [ ] Rapid message sending
- [ ] Multiple tabs open
- [ ] Browser back/forward buttons
- [ ] Page refresh during upload

## Security Testing

- [ ] Cannot access student routes as faculty
- [ ] Cannot access faculty routes as student
- [ ] Cannot access routes without login
- [ ] JWT token expires correctly
- [ ] Passwords are not visible in network tab
- [ ] API keys are not exposed in frontend

## Demo Readiness

- [ ] Sample PDF prepared (5-10 pages, educational)
- [ ] Know the demo flow by heart
- [ ] Practiced the 5-minute demo
- [ ] Tested all 4 languages in chat
- [ ] Screenshots taken as backup
- [ ] Internet connection is stable
- [ ] Laptop is charged / plugged in
- [ ] Browser tabs are clean
- [ ] No embarrassing bookmarks visible 😅

## Final Checks

- [ ] README.md is complete and accurate
- [ ] SETUP.md has clear instructions
- [ ] DEMO_GUIDE.md is ready
- [ ] All console.log() statements removed (or minimal)
- [ ] No TODO comments in production code
- [ ] Git repository is clean
- [ ] .gitignore is properly configured
- [ ] No sensitive data in repository

---

## If Something Breaks During Demo

### Backend Won't Start
1. Check if port 8000 is already in use
2. Verify virtual environment is activated
3. Check .env file exists with API key
4. Look at terminal error messages

### Frontend Won't Start
1. Check if port 5173 is already in use
2. Delete node_modules and reinstall
3. Clear npm cache: `npm cache clean --force`
4. Check for syntax errors in package.json

### API Key Issues
1. Verify key is correct (no extra spaces)
2. Check API quota hasn't been exceeded
3. Test with curl or Postman
4. Use backup API key if available

### PDF Upload Fails
1. Use a different PDF
2. Check file size (<10MB)
3. Ensure PDF is not password-protected
4. Check backend logs for specific error

### Chat Not Working
1. Check API key is valid
2. Verify PDF text was extracted
3. Check network tab for API errors
4. Try refreshing the page

---

## Success Criteria

✅ **Minimum Viable Demo:**
- Login works
- Upload 1 PDF successfully
- View summary and flashcards
- Chat works in at least 2 languages

✅ **Full Demo:**
- All features working
- All 4 languages tested
- No errors or crashes
- Smooth user experience

✅ **Impressive Demo:**
- Everything above +
- Fast performance
- Beautiful UI
- Confident presentation
- Good answers to questions

---

**Test everything at least twice before the demo! 🎯**
