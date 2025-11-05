"""
Authentication module for JWT-based user authentication.
Handles login, token generation, and user verification.
"""

from datetime import datetime, timedelta
from typing import Optional, Dict
from jose import JWTError, jwt
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from file_storage import load_json, save_json

load_dotenv()

# Configuration
SECRET_KEY = os.getenv("JWT_SECRET", "your-secret-key-change-this-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

USERS_FILE = "data/users.json"


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain password against a hashed password.
    
    Args:
        plain_password: Plain text password
        hashed_password: Hashed password from database
        
    Returns:
        True if password matches, False otherwise
    """
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """
    Hash a password for storing.
    
    Args:
        password: Plain text password
        
    Returns:
        Hashed password
    """
    return pwd_context.hash(password)


def authenticate_user(email: str, password: str) -> Optional[Dict]:
    """
    Authenticate a user with email and password.
    
    Args:
        email: User's email
        password: User's password
        
    Returns:
        User dict if authentication successful, None otherwise
    """
    users_data = load_json(USERS_FILE)
    
    if not users_data or "users" not in users_data:
        return None
    
    for user in users_data["users"]:
        if user["email"] == email:
            if verify_password(password, user["password"]):
                # Return user without password
                user_copy = user.copy()
                user_copy.pop("password", None)
                return user_copy
            return None
    
    return None


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Create a JWT access token.
    
    Args:
        data: Data to encode in the token
        expires_delta: Token expiration time
        
    Returns:
        Encoded JWT token
    """
    to_encode = data.copy()
    
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    
    return encoded_jwt


def decode_token(token: str) -> Optional[Dict]:
    """
    Decode and verify a JWT token.
    
    Args:
        token: JWT token to decode
        
    Returns:
        Decoded token data or None if invalid
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return None


def get_user_by_email(email: str) -> Optional[Dict]:
    """
    Get user information by email.
    
    Args:
        email: User's email
        
    Returns:
        User dict without password, or None if not found
    """
    users_data = load_json(USERS_FILE)
    
    if not users_data or "users" not in users_data:
        return None
    
    for user in users_data["users"]:
        if user["email"] == email:
            user_copy = user.copy()
            user_copy.pop("password", None)
            return user_copy
    
    return None


def create_user(email: str, password: str, role: str, name: str, **kwargs) -> bool:
    """
    Create a new user account.
    
    Args:
        email: User's email
        password: User's password (will be hashed)
        role: User role (faculty or student)
        name: User's full name
        **kwargs: Additional user fields (department, semester, etc.)
        
    Returns:
        True if user created successfully, False if user already exists
    """
    users_data = load_json(USERS_FILE)
    
    if not users_data:
        users_data = {"users": []}
    
    # Check if user already exists
    for user in users_data["users"]:
        if user["email"] == email:
            return False
    
    # Create new user
    new_user = {
        "email": email,
        "password": get_password_hash(password),
        "role": role,
        "name": name,
        **kwargs
    }
    
    users_data["users"].append(new_user)
    save_json(USERS_FILE, users_data)
    
    return True
