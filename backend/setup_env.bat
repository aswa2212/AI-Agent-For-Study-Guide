@echo off
echo Creating .env file...

(
echo GEMINI_API_KEY=AIzaSyBuARvxrMrVk1fIkM1zpXNnqu9P3ZHgvJ8
echo JWT_SECRET=hackathon-secret-key-2024-ai-study-guide-mvp
) > .env

echo.
echo ✅ .env file created successfully!
echo.
echo Your configuration:
echo - Gemini API Key: Configured
echo - JWT Secret: Auto-generated
echo.
pause
