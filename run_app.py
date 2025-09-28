#!/usr/bin/env python3
"""
Script to initialize database and run the Flask app.
"""

import os
import sys
from init_db import init_database
from app import app

def main():
    """Initialize database and run the app."""
    print("🚀 Starting QuizMaster Pro...")
    
    # Initialize database with sample data
    print("📊 Initializing database...")
    try:
        init_database()
        print("✅ Database initialized successfully!")
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        sys.exit(1)
    
    # Start the Flask app
    print("🌐 Starting Flask server...")
    print("📱 Open your browser and go to: http://localhost:5000")
    print("🛑 Press Ctrl+C to stop the server")
    
    try:
        app.run(debug=True, host='0.0.0.0', port=5000)
    except KeyboardInterrupt:
        print("\n👋 Server stopped. Goodbye!")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()