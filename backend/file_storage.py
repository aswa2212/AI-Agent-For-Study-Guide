"""
File-based storage utilities for the AI Study Guide application.
Handles JSON file operations and folder structure scanning.
"""

import json
import os
from pathlib import Path
from typing import Any, Optional, Dict, List


def save_json(filepath: str, data: Any) -> None:
    """
    Save data to JSON file with proper encoding.
    Creates parent directories if they don't exist.
    
    Args:
        filepath: Path to the JSON file
        data: Data to save (must be JSON serializable)
    """
    Path(filepath).parent.mkdir(parents=True, exist_ok=True)
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def load_json(filepath: str) -> Optional[Any]:
    """
    Load data from JSON file.
    
    Args:
        filepath: Path to the JSON file
        
    Returns:
        Loaded data or None if file doesn't exist
    """
    if not os.path.exists(filepath):
        return None
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except json.JSONDecodeError:
        return None


def scan_materials(base_path: str = "data/uploads") -> Dict[str, Dict[str, List[str]]]:
    """
    Scan folder structure to get available materials.
    
    Args:
        base_path: Base directory to scan
        
    Returns:
        Nested dictionary: {department: {semester: [subjects]}}
    """
    materials = {}
    
    if not os.path.exists(base_path):
        return materials
    
    for dept in os.listdir(base_path):
        dept_path = os.path.join(base_path, dept)
        if os.path.isdir(dept_path):
            materials[dept] = {}
            
            for sem in os.listdir(dept_path):
                sem_path = os.path.join(dept_path, sem)
                if os.path.isdir(sem_path):
                    subjects = []
                    for subject in os.listdir(sem_path):
                        subject_path = os.path.join(sem_path, subject)
                        if os.path.isdir(subject_path):
                            subjects.append(subject)
                    materials[dept][sem] = subjects
    
    return materials


def sanitize_folder_name(name: str) -> str:
    """
    Sanitize folder name by removing trailing spaces and replacing spaces with underscores.
    
    Args:
        name: Original folder name
        
    Returns:
        Sanitized folder name
    """
    # Strip leading/trailing spaces
    name = name.strip()
    # Replace spaces with underscores
    name = name.replace(" ", "_")
    # Remove any invalid characters for Windows paths
    invalid_chars = '<>:"|?*'
    for char in invalid_chars:
        name = name.replace(char, "")
    return name


def get_material_path(department: str, semester: str, subject: str, unit: str) -> str:
    """
    Get the full path for a material unit.
    
    Args:
        department: Department name
        semester: Semester name
        subject: Subject name
        unit: Unit name
        
    Returns:
        Full path to the unit directory
    """
    # Sanitize all folder names
    department = sanitize_folder_name(department)
    semester = sanitize_folder_name(semester)
    subject = sanitize_folder_name(subject)
    unit = sanitize_folder_name(unit)
    
    return os.path.join("data", "uploads", department, semester, subject, unit)


def get_units_for_subject(department: str, semester: str, subject: str) -> List[str]:
    """
    Get all units available for a subject.
    
    Args:
        department: Department name
        semester: Semester name
        subject: Subject name
        
    Returns:
        List of unit names
    """
    # Sanitize folder names
    department = sanitize_folder_name(department)
    semester = sanitize_folder_name(semester)
    subject = sanitize_folder_name(subject)
    
    subject_path = os.path.join("data", "uploads", department, semester, subject)
    
    if not os.path.exists(subject_path):
        return []
    
    units = []
    for unit in os.listdir(subject_path):
        unit_path = os.path.join(subject_path, unit)
        if os.path.isdir(unit_path):
            units.append(unit)
    
    return units


def material_exists(department: str, semester: str, subject: str, unit: str) -> bool:
    """
    Check if material exists for given parameters.
    
    Args:
        department: Department name
        semester: Semester name
        subject: Subject name
        unit: Unit name
        
    Returns:
        True if material exists, False otherwise
    """
    # get_material_path already sanitizes the names
    path = get_material_path(department, semester, subject, unit)
    pdf_path = os.path.join(path, "lecture.pdf")
    return os.path.exists(pdf_path)


def initialize_data_structure() -> None:
    """
    Initialize the data directory structure.
    Creates necessary folders if they don't exist.
    """
    # Create base directories
    os.makedirs("data/uploads", exist_ok=True)
    os.makedirs("data/temp", exist_ok=True)
    
    # Create .gitkeep for temp directory
    gitkeep_path = "data/temp/.gitkeep"
    if not os.path.exists(gitkeep_path):
        Path(gitkeep_path).touch()
    
    # Initialize users.json if it doesn't exist
    users_path = "data/users.json"
    if not os.path.exists(users_path):
        default_users = {
            "users": [
                {
                    "email": "faculty@college.edu",
                    "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5NU7FqKxM6ue.",  # faculty123
                    "role": "faculty",
                    "name": "Dr. Ramesh Kumar"
                },
                {
                    "email": "student@college.edu",
                    "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5NU7FqKxM6ue.",  # student123
                    "role": "student",
                    "name": "Priya Sharma",
                    "department": "Computer_Science",
                    "semester": "Semester_3"
                }
            ]
        }
        save_json(users_path, default_users)
