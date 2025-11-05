# 🏗️ System Architecture

## Overview

AI Study Guide is a full-stack web application that uses Google Gemini AI to automatically generate study materials from lecture PDFs. The system supports multi-language chat interactions, making education accessible across language barriers.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  React 18 + Vite + Tailwind CSS                      │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │   Login    │  │  Faculty   │  │  Student   │    │  │
│  │  │ Component  │  │ Dashboard  │  │ Dashboard  │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  │         │               │                │           │  │
│  │         └───────────────┴────────────────┘           │  │
│  │                         │                             │  │
│  │                    API Service (Axios)                │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP/REST
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      Backend (FastAPI)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  API Endpoints                                        │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │  │
│  │  │   Auth   │  │ Faculty  │  │ Student  │          │  │
│  │  │   /api/  │  │  /api/   │  │  /api/   │          │  │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘          │  │
│  └───────┼─────────────┼─────────────┼─────────────────┘  │
│          │             │             │                     │
│  ┌───────▼─────────────▼─────────────▼─────────────────┐  │
│  │  Business Logic Layer                                │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │  │
│  │  │   auth   │  │   pdf    │  │   ai     │          │  │
│  │  │   .py    │  │processor │  │ service  │          │  │
│  │  └──────────┘  └──────────┘  └──────────┘          │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│  ┌────────────────────────▼────────────────────────────┐  │
│  │  File Storage Layer (file_storage.py)               │  │
│  │  - JSON read/write                                   │  │
│  │  - Folder structure management                       │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    File System Storage                       │
│  data/                                                       │
│  ├── users.json              (User credentials)             │
│  ├── uploads/                (Organized by hierarchy)       │
│  │   └── {dept}/{sem}/{subject}/{unit}/                    │
│  │       ├── lecture.pdf                                    │
│  │       ├── summary.json                                   │
│  │       ├── flashcards.json                                │
│  │       ├── chat_history.json                              │
│  │       └── pdf_text.json                                  │
│  └── temp/                   (Temporary uploads)            │
└──────────────────────────────────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                   External Services                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Google Gemini API (gemini-1.5-flash)                │  │
│  │  - Summary generation                                 │  │
│  │  - Flashcard creation                                 │  │
│  │  - Multi-language chat                                │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend Layer

#### Technology Stack
- **React 18:** Component-based UI framework
- **Vite:** Fast build tool and dev server
- **Tailwind CSS:** Utility-first CSS framework
- **Axios:** HTTP client for API calls
- **React Router:** Client-side routing
- **Lucide React:** Icon library

#### Key Components

**1. Login Component**
- Handles authentication
- Demo account quick-fill buttons
- JWT token management

**2. Faculty Dashboard**
- File upload interface
- Form validation
- Progress indicators
- Material list view

**3. Student Dashboard**
- Hierarchical navigation (Dept → Sem → Subject → Unit)
- Tab-based content view
- Material loading and caching

**4. Flashcards Component**
- Card flip animation (CSS 3D transforms)
- Navigation controls
- Shuffle functionality
- Progress tracking

**5. Chat Interface**
- Real-time messaging UI
- Language selector
- Message history
- Auto-scroll
- Copy functionality

### Backend Layer

#### Technology Stack
- **FastAPI:** Modern Python web framework
- **Uvicorn:** ASGI server
- **Pydantic:** Data validation
- **python-jose:** JWT token handling
- **passlib:** Password hashing
- **pdfplumber:** PDF text extraction
- **google-generativeai:** Gemini API client

#### Core Modules

**1. main.py - API Server**
```python
Endpoints:
- POST /api/auth/login
- GET /api/auth/me
- POST /api/faculty/upload
- GET /api/faculty/materials
- GET /api/student/structure
- GET /api/student/materials
- POST /api/student/chat
- GET /api/student/chat-history
- DELETE /api/student/chat-history
```

**2. auth.py - Authentication**
- JWT token generation and validation
- Password hashing with bcrypt
- User lookup from JSON file
- Role-based access control

**3. pdf_processor.py - PDF Handling**
- Text extraction with pdfplumber
- Fallback to PyPDF2
- PDF validation
- Metadata extraction

**4. ai_service.py - AI Integration**
- Gemini API configuration
- Prompt engineering for summaries
- Flashcard generation with JSON parsing
- Multi-language chat with context

**5. file_storage.py - Data Management**
- JSON file read/write
- Folder structure scanning
- Path management
- Data initialization

### Storage Layer

#### File-Based Database

**Why File-Based?**
- ✅ Zero setup time
- ✅ Easy to debug (just open JSON files)
- ✅ Portable (copy folder = backup)
- ✅ No connection issues
- ✅ Perfect for hackathon MVP

**Data Structure:**
```
data/
├── users.json
│   └── { users: [{email, password, role, name, ...}] }
│
└── uploads/
    └── {Department}/
        └── {Semester}/
            └── {Subject}/
                └── {Unit}/
                    ├── lecture.pdf          (Original PDF)
                    ├── summary.json         (AI-generated summary)
                    ├── flashcards.json      (10 Q&A pairs)
                    ├── chat_history.json    (Conversation history)
                    └── pdf_text.json        (Extracted text + metadata)
```

### External Services

#### Google Gemini API

**Model:** gemini-1.5-flash
- Fast response times (<10s)
- Cost-effective
- Multi-language support
- Large context window

**Use Cases:**

1. **Summary Generation**
   - Input: PDF text (max 30k chars)
   - Output: Structured markdown summary
   - Prompt: Emphasizes key concepts, definitions, examples

2. **Flashcard Creation**
   - Input: PDF text
   - Output: JSON array of 10 Q&A pairs
   - Prompt: Diverse questions covering main topics

3. **Multi-Language Chat**
   - Input: User question + PDF context + language + history
   - Output: Contextual answer in selected language
   - Prompt: Restricts answers to lecture content

## Data Flow

### Upload Flow (Faculty)

```
1. User selects PDF and fills form
   ↓
2. Frontend validates file (type, size)
   ↓
3. FormData sent to /api/faculty/upload
   ↓
4. Backend saves to temp folder
   ↓
5. PDF validation (not encrypted, has pages)
   ↓
6. Text extraction (pdfplumber → PyPDF2 fallback)
   ↓
7. Create permanent folder structure
   ↓
8. Move PDF to permanent location
   ↓
9. Call Gemini API for summary (30s)
   ↓
10. Call Gemini API for flashcards (30s)
   ↓
11. Save all JSON files
   ↓
12. Return success with preview
```

### Chat Flow (Student)

```
1. User types message and selects language
   ↓
2. Frontend sends to /api/student/chat
   ↓
3. Backend loads PDF text from json
   ↓
4. Backend loads chat history
   ↓
5. Build prompt with context + history + language
   ↓
6. Call Gemini API
   ↓
7. Save message pair to chat_history.json
   ↓
8. Return response to frontend
   ↓
9. Display in chat UI with auto-scroll
```

## Security

### Authentication
- JWT tokens with HS256 algorithm
- Tokens expire after 24 hours
- Passwords hashed with bcrypt (cost factor 12)
- Role-based access control

### Authorization
- Middleware checks JWT on protected routes
- Faculty can only access faculty endpoints
- Students can only access student endpoints
- Token required in Authorization header

### Data Protection
- API keys stored in .env (not in repo)
- .gitignore prevents sensitive file commits
- No SQL injection risk (no database)
- File paths validated to prevent traversal

## Performance Optimization

### Frontend
- Lazy loading of components
- Memoization of expensive computations
- Debounced API calls
- Local state management (no Redux needed)

### Backend
- Async/await for I/O operations
- Streaming responses for large data
- File caching (PDF text stored for chat)
- Efficient JSON serialization

### AI API
- Text truncation to stay within limits
- Caching of generated content
- Fast model (gemini-1.5-flash)
- Retry logic with exponential backoff

## Scalability Considerations

### Current (MVP)
- File-based storage
- Single server deployment
- Suitable for 100-500 users
- No caching layer needed

### Future Enhancements

**Phase 1: Database Migration**
- PostgreSQL for structured data
- S3/MinIO for PDF storage
- Redis for session management
- Elasticsearch for search

**Phase 2: Microservices**
- Separate PDF processing service
- Dedicated AI service
- Queue system (RabbitMQ/Celery)
- Load balancer

**Phase 3: Cloud Deployment**
- Kubernetes orchestration
- Auto-scaling
- CDN for static assets
- Multi-region deployment

## Error Handling

### Frontend
- Try-catch blocks for API calls
- User-friendly error messages
- Loading states for async operations
- Graceful degradation

### Backend
- HTTPException for API errors
- Logging with Python logging module
- Validation with Pydantic
- Fallback mechanisms (PyPDF2 if pdfplumber fails)

### AI Service
- Retry logic (max 3 attempts)
- Timeout handling
- Fallback responses
- Error logging

## Testing Strategy

### Unit Tests (Future)
- Backend: pytest
- Frontend: Vitest + React Testing Library
- Coverage target: 80%

### Integration Tests (Future)
- API endpoint testing
- File system operations
- AI service mocking

### Manual Testing (Current)
- Comprehensive checklist (TESTING_CHECKLIST.md)
- Browser compatibility
- Edge case scenarios
- Performance benchmarks

## Deployment

### Development
```bash
# Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend
cd frontend
npm install
npm run dev
```

### Production (Future)

**Backend:**
- Docker container
- Gunicorn with Uvicorn workers
- Nginx reverse proxy
- SSL/TLS certificates

**Frontend:**
- npm run build
- Serve static files via Nginx
- CDN for assets
- Gzip compression

## Monitoring & Logging

### Current
- Console logs
- Browser DevTools
- Terminal output

### Future
- Application Performance Monitoring (APM)
- Error tracking (Sentry)
- Usage analytics
- API rate limiting

## Documentation

- **README.md:** Project overview
- **SETUP.md:** Installation guide
- **DEMO_GUIDE.md:** Presentation guide
- **TESTING_CHECKLIST.md:** QA checklist
- **QUICK_REFERENCE.md:** Cheat sheet
- **ARCHITECTURE.md:** This document

## Technology Decisions

### Why FastAPI?
- Fast performance (async support)
- Automatic API documentation
- Type hints and validation
- Modern Python features

### Why React?
- Component reusability
- Large ecosystem
- Great developer experience
- Virtual DOM performance

### Why File-Based Storage?
- Hackathon time constraints
- No setup complexity
- Easy to debug
- Sufficient for MVP scale

### Why Gemini API?
- Multi-language support
- Fast response times
- Cost-effective
- Easy integration

## Future Roadmap

### Short Term (1-2 months)
- [ ] OCR for scanned PDFs
- [ ] More languages (Spanish, French, etc.)
- [ ] Quiz generation
- [ ] Progress tracking
- [ ] Mobile responsive improvements

### Medium Term (3-6 months)
- [ ] Database migration
- [ ] User registration
- [ ] Email notifications
- [ ] Collaborative features
- [ ] Analytics dashboard

### Long Term (6-12 months)
- [ ] Mobile apps (React Native)
- [ ] Video lecture support
- [ ] Live tutoring integration
- [ ] Gamification
- [ ] Enterprise features

---

**This architecture is designed for rapid development while maintaining code quality and scalability potential.**
