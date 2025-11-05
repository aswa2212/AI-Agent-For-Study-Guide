"""
PDF processing utilities for extracting text from lecture PDFs.
Uses pdfplumber as primary method with PyPDF2 as fallback.
"""

import pdfplumber
import PyPDF2
from typing import Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def extract_text_from_pdf(pdf_path: str) -> Optional[str]:
    """
    Extract text from PDF file using pdfplumber.
    Falls back to PyPDF2 if pdfplumber fails.
    
    Args:
        pdf_path: Path to the PDF file
        
    Returns:
        Extracted text or None if extraction fails
    """
    # Try pdfplumber first (better for complex layouts)
    try:
        text = _extract_with_pdfplumber(pdf_path)
        if text and text.strip():
            logger.info(f"Successfully extracted {len(text)} characters using pdfplumber")
            return text.strip()
    except Exception as e:
        logger.warning(f"pdfplumber extraction failed: {e}")
    
    # Fallback to PyPDF2
    try:
        text = _extract_with_pypdf2(pdf_path)
        if text and text.strip():
            logger.info(f"Successfully extracted {len(text)} characters using PyPDF2")
            return text.strip()
    except Exception as e:
        logger.error(f"PyPDF2 extraction failed: {e}")
    
    return None


def _extract_with_pdfplumber(pdf_path: str) -> Optional[str]:
    """
    Extract text using pdfplumber library.
    
    Args:
        pdf_path: Path to the PDF file
        
    Returns:
        Extracted text or None
    """
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for page_num, page in enumerate(pdf.pages, 1):
            page_text = page.extract_text()
            if page_text:
                text += f"\n--- Page {page_num} ---\n"
                text += page_text
    
    return text if text.strip() else None


def _extract_with_pypdf2(pdf_path: str) -> Optional[str]:
    """
    Extract text using PyPDF2 library (fallback method).
    
    Args:
        pdf_path: Path to the PDF file
        
    Returns:
        Extracted text or None
    """
    text = ""
    with open(pdf_path, 'rb') as file:
        pdf_reader = PyPDF2.PdfReader(file)
        
        for page_num, page in enumerate(pdf_reader.pages, 1):
            page_text = page.extract_text()
            if page_text:
                text += f"\n--- Page {page_num} ---\n"
                text += page_text
    
    return text if text.strip() else None


def get_pdf_preview(pdf_text: str, max_length: int = 500) -> str:
    """
    Get first few characters as preview.
    
    Args:
        pdf_text: Full PDF text
        max_length: Maximum length of preview
        
    Returns:
        Preview text
    """
    if not pdf_text:
        return ""
    
    preview = pdf_text[:max_length]
    if len(pdf_text) > max_length:
        preview += "..."
    
    return preview


def validate_pdf(pdf_path: str) -> tuple[bool, str]:
    """
    Validate if PDF is readable and not corrupted.
    
    Args:
        pdf_path: Path to the PDF file
        
    Returns:
        Tuple of (is_valid, error_message)
    """
    try:
        with open(pdf_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            
            # Check if PDF is encrypted
            if pdf_reader.is_encrypted:
                return False, "PDF is password-protected"
            
            # Check if PDF has pages
            if len(pdf_reader.pages) == 0:
                return False, "PDF has no pages"
            
            # Try to extract text from first page
            first_page_text = pdf_reader.pages[0].extract_text()
            
            return True, "PDF is valid"
            
    except PyPDF2.errors.PdfReadError:
        return False, "PDF is corrupted or invalid"
    except Exception as e:
        return False, f"Error validating PDF: {str(e)}"


def get_pdf_metadata(pdf_path: str) -> dict:
    """
    Extract metadata from PDF file.
    
    Args:
        pdf_path: Path to the PDF file
        
    Returns:
        Dictionary containing metadata
    """
    metadata = {
        "pages": 0,
        "title": None,
        "author": None,
        "subject": None
    }
    
    try:
        with open(pdf_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            metadata["pages"] = len(pdf_reader.pages)
            
            if pdf_reader.metadata:
                metadata["title"] = pdf_reader.metadata.get("/Title")
                metadata["author"] = pdf_reader.metadata.get("/Author")
                metadata["subject"] = pdf_reader.metadata.get("/Subject")
    except Exception as e:
        logger.error(f"Error extracting metadata: {e}")
    
    return metadata
