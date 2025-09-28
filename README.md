# 🧠 QuizMaster Pro

A professional interactive quiz application built with Flask and modern web technologies.

## 🚀 Quick Start

### Option 1: Automated Setup (Windows)
1. Double-click `start_quiz_app.bat`
2. Open your browser to `http://localhost:5000`

### Option 2: Manual Setup

#### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

#### Installation Steps

1. **Activate Virtual Environment** (if you have one):
   ```cmd
   quiz_app_env\Scripts\activate
   ```

2. **Install Dependencies**:
   ```cmd
   pip install -r requirements.txt
   ```

3. **Initialize Database**:
   ```cmd
   python init_db.py
   ```

4. **Test Database** (optional):
   ```cmd
   python test_db.py
   ```

5. **Start the Application**:
   ```cmd
   python app.py
   ```
   
   Or use the comprehensive startup script:
   ```cmd
   python run_app.py
   ```

6. **Open Your Browser**:
   Navigate to `http://localhost:5000`

## 🎯 Features

### ✨ User Interface
- **Modern Design**: Professional gradient backgrounds and glass-morphism effects
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in and slide-in effects throughout
- **Interactive Elements**: Hover effects and micro-interactions

### 🎮 Quiz Experience
- **Timer System**: 5-minute countdown with visual urgency indicators
- **Progress Tracking**: Visual progress bar and question counter
- **Keyboard Navigation**: Arrow keys, Enter, and number keys (1-4) for options
- **Smart Validation**: Warns about unanswered questions before submission

### 📊 Results & Analytics
- **Performance Feedback**: Encouraging messages based on score percentage
- **Detailed Results**: Question-by-question breakdown with correct answers
- **Time Tracking**: Shows total time taken to complete the quiz
- **Visual Indicators**: Color-coded correct/incorrect answers

### 🛠️ Technical Features
- **RESTful API**: Clean API endpoints for all operations
- **Error Handling**: Graceful error messages and fallbacks
- **Loading States**: Professional spinners during API calls
- **Data Validation**: Backend validation for question limits and correct options

## 📁 Project Structure

```
quiz-app/
├── app.py                 # Main Flask application
├── models.py             # Database models
├── database.py           # Database configuration
├── init_db.py           # Database initialization with sample data
├── run_app.py           # Comprehensive startup script
├── test_db.py           # Database testing utility
├── test_scoring.py      # Unit tests for scoring logic
├── requirements.txt     # Python dependencies
├── start_quiz_app.bat   # Windows batch file for easy startup
├── templates/
│   └── index.html       # Main HTML template
└── static/
    ├── style.css        # Professional CSS styling
    └── js/
        └── quiz.js      # Interactive JavaScript functionality
```

## 🧪 Sample Data

The application comes with 4 sample quizzes:

1. **Programming Fundamentals** (5 questions)
   - HTML, Python, CSS basics
   
2. **JavaScript Basics** (4 questions)
   - Variables, arrays, methods, alerts
   
3. **Database Concepts** (3 questions)
   - SQL, primary keys, data extraction
   
4. **General Knowledge** (5 questions)
   - Geography, science, history

## 🔧 API Endpoints

### Quiz Management
- `GET /api/quizzes` - Get all available quizzes
- `POST /api/quizzes` - Create a new quiz
- `GET /api/quizzes/{id}/questions` - Get questions for a specific quiz
- `POST /api/quizzes/{id}/questions` - Add a question to a quiz
- `POST /api/quizzes/{id}/submit` - Submit quiz answers and get results

### Data Models
- **Quiz**: `id`, `title`
- **Question**: `id`, `quiz_id`, `text` (max 300 characters)
- **Option**: `id`, `question_id`, `text`, `is_correct`

## 🧪 Testing

Run the unit tests for scoring logic:
```cmd
python -m pytest test_scoring.py -v
```

Test database connectivity:
```cmd
python test_db.py
```

## 🎨 Customization

### Adding New Quizzes
1. Modify `init_db.py` to add your quiz data
2. Run `python init_db.py` to reinitialize the database

### Styling Changes
- Edit `static/style.css` for visual modifications
- Modify `templates/index.html` for structure changes

### Timer Settings
- Change `timeRemaining = 300` in `static/js/quiz.js` (value in seconds)

## 🐛 Troubleshooting

### "Error loading quizzes"
1. Run `python test_db.py` to check database status
2. Run `python init_db.py` to reinitialize with sample data
3. Check console for detailed error messages

### Database Issues
1. Delete `instance/quiz.db` file
2. Run `python init_db.py` to recreate database

### Port Already in Use
- Change the port in `app.py`: `app.run(debug=True, port=5001)`

## 📱 Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy your quiz experience! 🎉**