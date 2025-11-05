# File Upload Guide

## ✅ Fixed Issue: Spaces in Folder Names

The system now **automatically handles spaces** in department, semester, subject, and unit names!

### What Was Fixed
- **Problem**: Entering "AIML " (with trailing space) or "Semester 3" caused folder creation errors on Windows
- **Solution**: Added automatic sanitization that:
  - Removes leading/trailing spaces
  - Replaces spaces with underscores
  - Removes invalid Windows path characters

### Examples

| What You Type | What Gets Created |
|--------------|-------------------|
| `AIML ` | `AIML` |
| `Semester 3` | `Semester_3` |
| `Data Structures` | `Data_Structures` |
| `Unit 1` | `Unit_1` |

## 📝 How to Upload Files

### As Faculty:

1. **Login** with faculty credentials:
   - Email: `faculty@college.edu`
   - Password: `faculty123`

2. **Fill the upload form**:
   - **Department**: e.g., `AIML`, `Computer Science`, `Electronics`
   - **Semester**: e.g., `Semester 3`, `Sem 1`, `First Year`
   - **Subject**: e.g., `Data Structures`, `Machine Learning`
   - **Unit**: e.g., `Unit 1`, `Chapter 1`

3. **Select PDF file** (max 10MB, must be text-based, not scanned)

4. **Click Upload** and wait 30-60 seconds for AI processing

### Tips for Best Results

✅ **DO:**
- Use descriptive names (spaces are OK now!)
- Upload text-based PDFs
- Keep files under 10MB
- Use consistent naming across uploads

❌ **DON'T:**
- Upload scanned/image PDFs (no text to extract)
- Upload password-protected PDFs
- Use special characters like `< > : " | ? *`
- Upload files over 10MB

## 🔄 What Happens After Upload

The system automatically:
1. Validates the PDF
2. Extracts text content
3. Generates AI summary (using Google Gemini)
4. Creates 10 flashcards
5. Prepares chat interface with context
6. Saves everything in organized folders

## 📂 Folder Structure Created

```
data/uploads/
└── AIML/
    └── Semester_3/
        └── Data_Structures/
            └── Unit_1/
                ├── lecture.pdf
                ├── summary.json
                ├── flashcards.json
                ├── chat_history.json
                └── pdf_text.json
```

## 🎓 As Student

Students can then:
- Browse by Department → Semester → Subject → Unit
- View AI-generated summaries
- Study with interactive flashcards
- Chat with AI about the content in multiple languages

## 🐛 Troubleshooting

**Upload fails with "Could not extract text"**
- PDF might be scanned/image-based
- Try a different PDF with selectable text

**Upload takes too long**
- Normal processing time is 30-60 seconds
- Check internet connection (AI API needs connectivity)
- Check backend logs for errors

**"File size exceeds limit"**
- Compress the PDF or split into smaller units
- Maximum allowed: 10MB per file

## 🔧 Technical Notes

- Backend automatically reloads when code changes
- Folder names are sanitized server-side
- All spaces become underscores in file system
- Frontend displays original names with spaces
