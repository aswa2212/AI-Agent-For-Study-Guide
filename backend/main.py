"""
FastAPI main application for AI Study Guide.
Handles all API endpoints for authentication, file uploads, and student access.
"""

from fastapi import FastAPI, File, UploadFile, Form, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Optional, List
import os
import shutil
import logging

# Import local modules
from auth import authenticate_user, create_access_token, decode_token, get_user_by_email
from pdf_processor import extract_text_from_pdf, get_pdf_preview, validate_pdf, get_pdf_metadata
from ai_service import generate_summary, generate_flashcards, chat_with_content, test_api_connection
from file_storage import (
    save_json, load_json, scan_materials, get_material_path,
    get_units_for_subject, material_exists, initialize_data_structure
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="AI Study Guide API",
    description="Backend API for Generative AI Study Guide application",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize data structure on startup
initialize_data_structure()

# Pydantic models
class LoginRequest(BaseModel):
    email: str
    password: str

class ChatRequest(BaseModel):
    message: str
    language: str = "English"
    department: str
    semester: str
    subject: str
    unit: str

class GenerateFlashcardsRequest(BaseModel):
    department: str
    semester: str
    subject: str
    unit: str
    count: int = 10

class TokenData(BaseModel):
    email: str
    role: str
    name: str

# Dependency for authentication
async def get_current_user(authorization: Optional[str] = Header(None)) -> dict:
    """
    Dependency to get current authenticated user from JWT token.
    """
    if not authorization:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    try:
        # Extract token from "Bearer <token>"
        scheme, token = authorization.split()
        if scheme.lower() != "bearer":
            raise HTTPException(status_code=401, detail="Invalid authentication scheme")
        
        payload = decode_token(token)
        if not payload:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        email = payload.get("sub")
        if not email:
            raise HTTPException(status_code=401, detail="Invalid token payload")
        
        user = get_user_by_email(email)
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        
        return user
        
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    except Exception as e:
        logger.error(f"Authentication error: {e}")
        raise HTTPException(status_code=401, detail="Authentication failed")


# Root endpoint
@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "status": "online",
        "message": "AI Study Guide API is running",
        "version": "1.0.0"
    }


# Test Gemini API
@app.get("/api/test-ai")
async def test_ai():
    """Test if Gemini API is working."""
    success, message = test_api_connection()
    return {
        "success": success,
        "message": message
    }


# Authentication endpoints
@app.post("/api/auth/login")
async def login(request: LoginRequest):
    """
    Authenticate user and return JWT token.
    """
    user = authenticate_user(request.email, request.password)
    
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create access token
    access_token = create_access_token(data={"sub": user["email"]})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }


@app.get("/api/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    """
    Get current authenticated user information.
    """
    return current_user


# Faculty endpoints
@app.post("/api/faculty/upload")
async def upload_material(
    file: UploadFile = File(...),
    department: str = Form(...),
    semester: str = Form(...),
    subject: str = Form(...),
    unit: str = Form(...),
    current_user: dict = Depends(get_current_user)
):
    """
    Upload PDF and generate AI study materials.
    """
    # Check if user is faculty
    if current_user.get("role") != "faculty":
        raise HTTPException(status_code=403, detail="Only faculty can upload materials")
    
    # Validate file type
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Validate file size (max 10MB)
    file_size = 0
    chunk_size = 1024 * 1024  # 1MB chunks
    temp_file_path = f"data/temp/{file.filename}"
    
    try:
        # Save uploaded file temporarily
        with open(temp_file_path, "wb") as buffer:
            while chunk := await file.read(chunk_size):
                file_size += len(chunk)
                if file_size > 10 * 1024 * 1024:  # 10MB
                    os.remove(temp_file_path)
                    raise HTTPException(status_code=400, detail="File size exceeds 10MB limit")
                buffer.write(chunk)
        
        # Validate PDF
        is_valid, error_message = validate_pdf(temp_file_path)
        if not is_valid:
            os.remove(temp_file_path)
            raise HTTPException(status_code=400, detail=error_message)
        
        # Extract text from PDF
        logger.info("Extracting text from PDF...")
        pdf_text = extract_text_from_pdf(temp_file_path)
        
        if not pdf_text:
            os.remove(temp_file_path)
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from PDF. It might be a scanned image or corrupted."
            )
        
        # Get PDF metadata
        metadata = get_pdf_metadata(temp_file_path)
        
        # Create material directory
        material_path = get_material_path(department, semester, subject, unit)
        os.makedirs(material_path, exist_ok=True)
        
        # Move PDF to permanent location
        pdf_path = os.path.join(material_path, "lecture.pdf")
        shutil.move(temp_file_path, pdf_path)
        
        # Generate AI content
        logger.info("Generating summary...")
        summary = generate_summary(pdf_text)
        
        logger.info("Generating flashcards...")
        flashcards = generate_flashcards(pdf_text, count=10)
        
        # Save generated content
        save_json(os.path.join(material_path, "summary.json"), {
            "summary": summary,
            "generated_at": str(os.path.getmtime(pdf_path))
        })
        
        save_json(os.path.join(material_path, "flashcards.json"), {
            "flashcards": flashcards,
            "generated_at": str(os.path.getmtime(pdf_path))
        })
        
        # Initialize empty chat history
        save_json(os.path.join(material_path, "chat_history.json"), {
            "messages": []
        })
        
        # Save PDF text for chat context
        save_json(os.path.join(material_path, "pdf_text.json"), {
            "text": pdf_text,
            "metadata": metadata
        })
        
        return {
            "success": True,
            "message": "Material uploaded and processed successfully",
            "summary_preview": get_pdf_preview(summary, 300),
            "flashcard_count": len(flashcards),
            "metadata": metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing upload: {e}")
        # Clean up temporary file if it exists
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")


@app.get("/api/faculty/materials")
async def get_faculty_materials(current_user: dict = Depends(get_current_user)):
    """
    Get all uploaded materials (for faculty).
    """
    if current_user.get("role") != "faculty":
        raise HTTPException(status_code=403, detail="Only faculty can access this endpoint")
    
    materials = scan_materials()
    
    # Add more details for each material
    detailed_materials = []
    for dept, semesters in materials.items():
        for sem, subjects in semesters.items():
            for subject in subjects:
                units = get_units_for_subject(dept, sem, subject)
                for unit in units:
                    material_path = get_material_path(dept, sem, subject, unit)
                    pdf_path = os.path.join(material_path, "lecture.pdf")
                    
                    if os.path.exists(pdf_path):
                        detailed_materials.append({
                            "department": dept,
                            "semester": sem,
                            "subject": subject,
                            "unit": unit,
                            "uploaded_at": os.path.getmtime(pdf_path)
                        })
    
    return {
        "materials": detailed_materials,
        "total": len(detailed_materials)
    }


# Student endpoints
@app.get("/api/student/structure")
async def get_material_structure(current_user: dict = Depends(get_current_user)):
    """
    Get the hierarchical structure of available materials.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    return scan_materials()


@app.get("/api/student/units")
async def get_units(
    department: str,
    semester: str,
    subject: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Get available units for a specific subject.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    units = get_units_for_subject(department, semester, subject)
    return {"units": units}


@app.get("/api/student/materials")
async def get_student_materials(
    department: str,
    semester: str,
    subject: str,
    unit: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Get study materials for a specific unit.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    # Check if material exists
    if not material_exists(department, semester, subject, unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(department, semester, subject, unit)
    
    # Load summary
    summary_data = load_json(os.path.join(material_path, "summary.json"))
    summary = summary_data.get("summary", "Summary not available") if summary_data else "Summary not available"
    
    # Check for student-specific flashcards first
    student_email = current_user.get("email", "").replace("@", "_at_").replace(".", "_")
    student_flashcards_path = os.path.join(material_path, f"flashcards_{student_email}.json")
    
    # Load flashcards (student's personal ones if available, otherwise faculty's default)
    if os.path.exists(student_flashcards_path):
        flashcards_data = load_json(student_flashcards_path)
        flashcards = flashcards_data.get("flashcards", []) if flashcards_data else []
        has_personal_flashcards = True
    else:
        flashcards_data = load_json(os.path.join(material_path, "flashcards.json"))
        flashcards = flashcards_data.get("flashcards", []) if flashcards_data else []
        has_personal_flashcards = False
    
    # PDF URL
    pdf_url = f"/api/student/pdf?department={department}&semester={semester}&subject={subject}&unit={unit}"
    
    return {
        "department": department,
        "semester": semester,
        "subject": subject,
        "unit": unit,
        "summary": summary,
        "flashcards": flashcards,
        "has_personal_flashcards": has_personal_flashcards,
        "pdf_url": pdf_url
    }


@app.get("/api/student/pdf")
async def get_pdf(
    department: str,
    semester: str,
    subject: str,
    unit: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Download PDF file.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    material_path = get_material_path(department, semester, subject, unit)
    pdf_path = os.path.join(material_path, "lecture.pdf")
    
    if not os.path.exists(pdf_path):
        raise HTTPException(status_code=404, detail="PDF not found")
    
    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename=f"{subject}_{unit}.pdf"
    )


@app.post("/api/student/generate-flashcards")
async def generate_student_flashcards(
    request: GenerateFlashcardsRequest,
    current_user: dict = Depends(get_current_user)
):
    """
    Generate personalized flashcards for a student from the PDF content.
    Students can create their own flashcards with custom count.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    # Check if material exists
    if not material_exists(request.department, request.semester, request.subject, request.unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(request.department, request.semester, request.subject, request.unit)
    
    # Load PDF text
    pdf_text_data = load_json(os.path.join(material_path, "pdf_text.json"))
    if not pdf_text_data:
        raise HTTPException(status_code=500, detail="PDF text not available")
    
    pdf_text = pdf_text_data.get("text", "")
    
    # Generate personalized flashcards
    try:
        logger.info(f"Generating {request.count} personalized flashcards for {current_user.get('email')}")
        flashcards = generate_flashcards(pdf_text, count=request.count)
        
        # Save student-specific flashcards
        student_email = current_user.get("email", "").replace("@", "_at_").replace(".", "_")
        student_flashcards_path = os.path.join(material_path, f"flashcards_{student_email}.json")
        
        save_json(student_flashcards_path, {
            "flashcards": flashcards,
            "generated_at": str(os.path.getmtime(os.path.join(material_path, "lecture.pdf"))),
            "student_email": current_user.get("email"),
            "count": request.count
        })
        
        return {
            "success": True,
            "message": f"Generated {len(flashcards)} personalized flashcards",
            "flashcards": flashcards,
            "count": len(flashcards)
        }
        
    except Exception as e:
        logger.error(f"Error generating flashcards: {e}")
        raise HTTPException(status_code=500, detail=f"Error generating flashcards: {str(e)}")


@app.delete("/api/student/flashcards")
async def delete_student_flashcards(
    department: str,
    semester: str,
    subject: str,
    unit: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Delete student's personalized flashcards and revert to faculty's default.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    if not material_exists(department, semester, subject, unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(department, semester, subject, unit)
    student_email = current_user.get("email", "").replace("@", "_at_").replace(".", "_")
    student_flashcards_path = os.path.join(material_path, f"flashcards_{student_email}.json")
    
    if os.path.exists(student_flashcards_path):
        os.remove(student_flashcards_path)
        return {"success": True, "message": "Personal flashcards deleted. Reverted to default."}
    else:
        return {"success": True, "message": "No personal flashcards to delete."}


@app.post("/api/student/chat")
async def chat(
    request: ChatRequest,
    current_user: dict = Depends(get_current_user)
):
    """
    Chat with PDF content in multiple languages.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    # Check if material exists
    if not material_exists(request.department, request.semester, request.subject, request.unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(request.department, request.semester, request.subject, request.unit)
    
    # Load PDF text
    pdf_text_data = load_json(os.path.join(material_path, "pdf_text.json"))
    if not pdf_text_data:
        raise HTTPException(status_code=500, detail="PDF text not available")
    
    pdf_text = pdf_text_data.get("text", "")
    
    # Load chat history
    chat_history_path = os.path.join(material_path, "chat_history.json")
    chat_history_data = load_json(chat_history_path) or {"messages": []}
    chat_history = chat_history_data.get("messages", [])
    
    # Generate response
    try:
        response = chat_with_content(
            user_message=request.message,
            pdf_text=pdf_text,
            language=request.language,
            chat_history=chat_history
        )
        
        # Save to chat history
        chat_history.append({
            "role": "user",
            "content": request.message,
            "language": request.language
        })
        chat_history.append({
            "role": "assistant",
            "content": response,
            "language": request.language
        })
        
        # Keep only last 50 messages
        if len(chat_history) > 50:
            chat_history = chat_history[-50:]
        
        save_json(chat_history_path, {"messages": chat_history})
        
        return {
            "response": response,
            "language": request.language
        }
        
    except Exception as e:
        logger.error(f"Error in chat: {e}")
        raise HTTPException(status_code=500, detail=f"Error generating response: {str(e)}")


@app.get("/api/student/chat-history")
async def get_chat_history(
    department: str,
    semester: str,
    subject: str,
    unit: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Get chat history for a specific material.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    if not material_exists(department, semester, subject, unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(department, semester, subject, unit)
    chat_history_path = os.path.join(material_path, "chat_history.json")
    
    chat_history_data = load_json(chat_history_path) or {"messages": []}
    
    return {
        "messages": chat_history_data.get("messages", [])
    }


@app.delete("/api/student/chat-history")
async def clear_chat_history(
    department: str,
    semester: str,
    subject: str,
    unit: str,
    current_user: dict = Depends(get_current_user)
):
    """
    Clear chat history for a specific material.
    """
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Only students can access this endpoint")
    
    if not material_exists(department, semester, subject, unit):
        raise HTTPException(status_code=404, detail="Material not found")
    
    material_path = get_material_path(department, semester, subject, unit)
    chat_history_path = os.path.join(material_path, "chat_history.json")
    
    save_json(chat_history_path, {"messages": []})
    
    return {"success": True, "message": "Chat history cleared"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
