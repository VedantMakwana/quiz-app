#!/usr/bin/env python3
"""
Database initialization script for the Quiz App.
Run this script to create the database tables and add sample data.
"""

from app import app
from database import db
from models import Quiz, Question, Option

def init_database():
    """Initialize the database with all tables and sample data."""
    with app.app_context():
        # Drop all tables and recreate them
        db.drop_all()
        db.create_all()
        print("Database tables created successfully!")
        
        # Add comprehensive sample data
        add_sample_data()
        print("Sample data added successfully!")

def add_sample_data():
    """Add sample quizzes with questions and options."""
    
    # Quiz 1: Programming Fundamentals
    quiz1 = Quiz(title="Programming Fundamentals")
    db.session.add(quiz1)
    db.session.flush()
    
    # Quiz 1 Questions
    questions_quiz1 = [
        {
            "text": "What does HTML stand for?",
            "options": [
                {"text": "Hyper Text Markup Language", "is_correct": True},
                {"text": "High Tech Modern Language", "is_correct": False},
                {"text": "Home Tool Markup Language", "is_correct": False},
                {"text": "Hyperlink and Text Markup Language", "is_correct": False}
            ]
        },
        {
            "text": "Which of the following is a Python web framework?",
            "options": [
                {"text": "React", "is_correct": False},
                {"text": "Flask", "is_correct": True},
                {"text": "Angular", "is_correct": False},
                {"text": "Vue.js", "is_correct": False}
            ]
        },
        {
            "text": "What is the correct way to create a function in Python?",
            "options": [
                {"text": "function myFunction():", "is_correct": False},
                {"text": "def myFunction():", "is_correct": True},
                {"text": "create myFunction():", "is_correct": False},
                {"text": "func myFunction():", "is_correct": False}
            ]
        },
        {
            "text": "Which data type is used to store text in Python?",
            "options": [
                {"text": "int", "is_correct": False},
                {"text": "float", "is_correct": False},
                {"text": "str", "is_correct": True},
                {"text": "bool", "is_correct": False}
            ]
        },
        {
            "text": "What does CSS stand for?",
            "options": [
                {"text": "Computer Style Sheets", "is_correct": False},
                {"text": "Cascading Style Sheets", "is_correct": True},
                {"text": "Creative Style Sheets", "is_correct": False},
                {"text": "Colorful Style Sheets", "is_correct": False}
            ]
        }
    ]
    
    add_questions_to_quiz(quiz1.id, questions_quiz1)
    
    # Quiz 2: JavaScript Basics
    quiz2 = Quiz(title="JavaScript Basics")
    db.session.add(quiz2)
    db.session.flush()
    
    questions_quiz2 = [
        {
            "text": "How do you declare a variable in JavaScript?",
            "options": [
                {"text": "var myVar;", "is_correct": True},
                {"text": "variable myVar;", "is_correct": False},
                {"text": "v myVar;", "is_correct": False},
                {"text": "declare myVar;", "is_correct": False}
            ]
        },
        {
            "text": "Which method is used to add an element to the end of an array?",
            "options": [
                {"text": "append()", "is_correct": False},
                {"text": "push()", "is_correct": True},
                {"text": "add()", "is_correct": False},
                {"text": "insert()", "is_correct": False}
            ]
        },
        {
            "text": "What is the correct way to write a JavaScript array?",
            "options": [
                {"text": "var colors = 'red', 'green', 'blue'", "is_correct": False},
                {"text": "var colors = ['red', 'green', 'blue']", "is_correct": True},
                {"text": "var colors = (1:'red', 2:'green', 3:'blue')", "is_correct": False},
                {"text": "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')", "is_correct": False}
            ]
        },
        {
            "text": "How do you write 'Hello World' in an alert box?",
            "options": [
                {"text": "alertBox('Hello World');", "is_correct": False},
                {"text": "msg('Hello World');", "is_correct": False},
                {"text": "alert('Hello World');", "is_correct": True},
                {"text": "msgBox('Hello World');", "is_correct": False}
            ]
        }
    ]
    
    add_questions_to_quiz(quiz2.id, questions_quiz2)
    
    # Quiz 3: Database Concepts
    quiz3 = Quiz(title="Database Concepts")
    db.session.add(quiz3)
    db.session.flush()
    
    questions_quiz3 = [
        {
            "text": "What does SQL stand for?",
            "options": [
                {"text": "Structured Query Language", "is_correct": True},
                {"text": "Simple Query Language", "is_correct": False},
                {"text": "Standard Query Language", "is_correct": False},
                {"text": "Sequential Query Language", "is_correct": False}
            ]
        },
        {
            "text": "Which SQL statement is used to extract data from a database?",
            "options": [
                {"text": "EXTRACT", "is_correct": False},
                {"text": "GET", "is_correct": False},
                {"text": "SELECT", "is_correct": True},
                {"text": "OPEN", "is_correct": False}
            ]
        },
        {
            "text": "What is a primary key in a database?",
            "options": [
                {"text": "A key that opens the database", "is_correct": False},
                {"text": "A unique identifier for each record", "is_correct": True},
                {"text": "The first column in a table", "is_correct": False},
                {"text": "A password for the database", "is_correct": False}
            ]
        }
    ]
    
    add_questions_to_quiz(quiz3.id, questions_quiz3)
    
    # Quiz 4: General Knowledge
    quiz4 = Quiz(title="General Knowledge")
    db.session.add(quiz4)
    db.session.flush()
    
    questions_quiz4 = [
        {
            "text": "What is the capital of France?",
            "options": [
                {"text": "London", "is_correct": False},
                {"text": "Berlin", "is_correct": False},
                {"text": "Paris", "is_correct": True},
                {"text": "Madrid", "is_correct": False}
            ]
        },
        {
            "text": "Which planet is known as the Red Planet?",
            "options": [
                {"text": "Venus", "is_correct": False},
                {"text": "Mars", "is_correct": True},
                {"text": "Jupiter", "is_correct": False},
                {"text": "Saturn", "is_correct": False}
            ]
        },
        {
            "text": "What is the largest ocean on Earth?",
            "options": [
                {"text": "Atlantic Ocean", "is_correct": False},
                {"text": "Indian Ocean", "is_correct": False},
                {"text": "Arctic Ocean", "is_correct": False},
                {"text": "Pacific Ocean", "is_correct": True}
            ]
        },
        {
            "text": "In which year did World War II end?",
            "options": [
                {"text": "1944", "is_correct": False},
                {"text": "1945", "is_correct": True},
                {"text": "1946", "is_correct": False},
                {"text": "1947", "is_correct": False}
            ]
        },
        {
            "text": "What is the chemical symbol for gold?",
            "options": [
                {"text": "Go", "is_correct": False},
                {"text": "Gd", "is_correct": False},
                {"text": "Au", "is_correct": True},
                {"text": "Ag", "is_correct": False}
            ]
        }
    ]
    
    add_questions_to_quiz(quiz4.id, questions_quiz4)
    
    # Commit all changes
    db.session.commit()

def add_questions_to_quiz(quiz_id, questions_data):
    """Helper function to add questions and options to a quiz."""
    for question_data in questions_data:
        question = Question(text=question_data["text"], quiz_id=quiz_id)
        db.session.add(question)
        db.session.flush()  # Get the question ID
        
        for option_data in question_data["options"]:
            option = Option(
                text=option_data["text"],
                is_correct=option_data["is_correct"],
                question_id=question.id
            )
            db.session.add(option)

if __name__ == '__main__':
    init_database()