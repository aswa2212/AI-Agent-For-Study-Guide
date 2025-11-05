"""
AI service for generating summaries, flashcards, and chat responses.
Uses Google Gemini API for all AI operations.
"""

import google.generativeai as genai
import os
import json
import logging
from typing import List, Dict, Optional
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    # Use gemini-2.0-flash (faster and more recent than 1.5-flash)
    model = genai.GenerativeModel('gemini-2.0-flash')
else:
    logger.warning("GEMINI_API_KEY not found in environment variables")
    model = None


def generate_summary(pdf_text: str) -> str:
    """
    Generate a concise study guide summary from PDF text.
    
    Args:
        pdf_text: Extracted text from PDF
        
    Returns:
        Formatted summary with key concepts, definitions, and examples
    """
    if not model:
        return "Error: Gemini API not configured. Please set GEMINI_API_KEY in .env file."
    
    # Truncate text if too long (Gemini has token limits)
    max_chars = 30000
    if len(pdf_text) > max_chars:
        pdf_text = pdf_text[:max_chars] + "\n... (content truncated)"
    
    prompt = f"""Create a comprehensive study guide summary from this lecture content:

{pdf_text}

Format the summary as follows:

## Key Concepts
- List the main concepts and topics covered
- Include brief explanations for each

## Important Definitions
- Term: Clear definition
- Include all technical terms and their meanings

## Examples and Applications
- Provide practical examples mentioned in the lecture
- Explain real-world applications

## Summary Points
- Bullet points of the most important takeaways
- Focus on what students need to remember for exams

Keep the summary concise but comprehensive (500-800 words). Use clear, student-friendly language. Format with proper markdown headings and bullet points."""

    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        logger.error(f"Error generating summary: {e}")
        return f"Error generating summary: {str(e)}"


def generate_flashcards(pdf_text: str, count: int = 10) -> List[Dict[str, str]]:
    """
    Generate educational flashcards from PDF content.
    
    Args:
        pdf_text: Extracted text from PDF
        count: Number of flashcards to generate
        
    Returns:
        List of dictionaries with 'question' and 'answer' keys
    """
    if not model:
        return [{"question": "Error", "answer": "Gemini API not configured"}]
    
    # Truncate text if too long
    max_chars = 30000
    if len(pdf_text) > max_chars:
        pdf_text = pdf_text[:max_chars] + "\n... (content truncated)"
    
    prompt = f"""Create exactly {count} educational flashcards from this lecture content:

{pdf_text}

Generate flashcards that:
1. Cover the most important concepts and definitions
2. Include both factual recall and conceptual understanding questions
3. Have clear, concise questions
4. Provide complete, accurate answers

Return ONLY a valid JSON array in this exact format (no additional text):
[
  {{"question": "What is...", "answer": "..."}},
  {{"question": "Explain...", "answer": "..."}},
  ...
]

Make sure questions are diverse and cover different aspects of the topic."""

    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip()
        
        # Extract JSON from response (handle markdown code blocks)
        if "```json" in response_text:
            response_text = response_text.split("```json")[1].split("```")[0].strip()
        elif "```" in response_text:
            response_text = response_text.split("```")[1].split("```")[0].strip()
        
        flashcards = json.loads(response_text)
        
        # Validate format
        if not isinstance(flashcards, list):
            raise ValueError("Response is not a list")
        
        for card in flashcards:
            if not isinstance(card, dict) or 'question' not in card or 'answer' not in card:
                raise ValueError("Invalid flashcard format")
        
        return flashcards[:count]  # Ensure we return exactly 'count' cards
        
    except json.JSONDecodeError as e:
        logger.error(f"Error parsing flashcards JSON: {e}")
        # Return fallback flashcards
        return [
            {
                "question": "Error generating flashcards",
                "answer": "Please try uploading the PDF again or contact support."
            }
        ]
    except Exception as e:
        logger.error(f"Error generating flashcards: {e}")
        return [
            {
                "question": "Error generating flashcards",
                "answer": str(e)
            }
        ]


def chat_with_content(
    user_message: str,
    pdf_text: str,
    language: str = "English",
    chat_history: List[Dict[str, str]] = None
) -> str:
    """
    Generate context-aware chat response about PDF content.
    
    Args:
        user_message: User's question or message
        pdf_text: Extracted text from PDF (context)
        language: Target language for response (English, Tamil, Hindi, Malayalam)
        chat_history: Previous conversation history
        
    Returns:
        AI-generated response in the specified language
    """
    if not model:
        return "Error: Gemini API not configured. Please set GEMINI_API_KEY in .env file."
    
    if chat_history is None:
        chat_history = []
    
    # Truncate PDF text for context
    max_chars = 20000
    if len(pdf_text) > max_chars:
        pdf_text = pdf_text[:max_chars] + "\n... (content truncated)"
    
    # Build conversation context
    conversation_context = ""
    if chat_history:
        recent_history = chat_history[-5:]  # Last 5 messages for context
        for msg in recent_history:
            role = msg.get('role', 'user')
            content = msg.get('content', '')
            conversation_context += f"{role.upper()}: {content}\n"
    
    # Language-specific instructions
    language_instruction = {
        "English": "Respond in clear, simple English.",
        "Tamil": "தமிழில் பதிலளிக்கவும். Use simple Tamil that college students can understand.",
        "Hindi": "हिंदी में जवाब दें। Use simple Hindi that college students can understand.",
        "Malayalam": "മലയാളത്തിൽ ഉത്തരം നൽകുക. Use simple Malayalam that college students can understand."
    }.get(language, "Respond in English.")
    
    prompt = f"""You are a helpful educational assistant helping college students understand their lecture material.

LECTURE CONTENT:
{pdf_text}

PREVIOUS CONVERSATION:
{conversation_context}

CURRENT QUESTION:
{user_message}

INSTRUCTIONS:
1. {language_instruction}
2. Answer based ONLY on the lecture content provided above
3. If the question is outside the lecture content, politely say you can only answer questions about this specific lecture
4. Use simple language suitable for college students
5. Provide examples when explaining concepts
6. Keep responses concise (3-5 sentences unless asked for more detail)
7. Be encouraging and supportive

Answer the student's question now:"""

    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        logger.error(f"Error in chat: {e}")
        
        # Language-specific error messages
        error_messages = {
            "English": f"I'm having trouble processing your request. Please try again.",
            "Tamil": "உங்கள் கோரிக்கையை செயலாக்குவதில் சிக்கல் உள்ளது. மீண்டும் முயற்சிக்கவும்.",
            "Hindi": "आपके अनुरोध को संसाधित करने में समस्या हो रही है। कृपया पुनः प्रयास करें।",
            "Malayalam": "നിങ്ങളുടെ അഭ്യർത്ഥന പ്രോസസ്സ് ചെയ്യുന്നതിൽ പ്രശ്നമുണ്ട്. വീണ്ടും ശ്രമിക്കുക."
        }
        
        return error_messages.get(language, error_messages["English"])


def test_api_connection() -> tuple[bool, str]:
    """
    Test if Gemini API is properly configured and working.
    
    Returns:
        Tuple of (success, message)
    """
    if not GEMINI_API_KEY:
        return False, "GEMINI_API_KEY not found in environment variables"
    
    if not model:
        return False, "Gemini model not initialized"
    
    try:
        response = model.generate_content("Say 'API is working' if you can read this.")
        if response.text:
            return True, "Gemini API is working correctly"
        else:
            return False, "Gemini API returned empty response"
    except Exception as e:
        return False, f"Gemini API error: {str(e)}"
