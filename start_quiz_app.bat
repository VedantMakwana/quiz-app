@echo off
echo 🚀 Starting QuizMaster Pro...
echo.

REM Activate virtual environment if it exists
if exist "quiz_app_env\Scripts\activate.bat" (
    echo 📦 Activating virtual environment...
    call quiz_app_env\Scripts\activate.bat
)

REM Install requirements if needed
echo 📋 Installing requirements...
pip install -r requirements.txt

REM Run the application
echo 🌐 Starting the application...
python run_app.py

pause