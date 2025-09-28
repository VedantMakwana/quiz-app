document.addEventListener('DOMContentLoaded', function() {
    
    // Global state
    let activeQuizId = null;
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let selectedAnswers = {};
    let timerInterval = null;
    let timeRemaining = 300; // 5 minutes timer
    let quizStartTime = null;

    // View containers
    const selectionView = document.getElementById('selection-view');
    const quizView = document.getElementById('quiz-view');
    const resultsView = document.getElementById('results-view');
    const loadingSpinner = document.getElementById('loading-spinner');

    // Quiz view elements
    const timerDisplay = document.getElementById('timer-display');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const prevButton = document.getElementById('prev-btn');
    const nextButton = document.getElementById('next-btn');
    const submitButton = document.getElementById('submit-btn');
    const progressBar = document.getElementById('progress-bar');
    const questionCounter = document.getElementById('question-counter');

    // Results view elements
    const scoreText = document.getElementById('score-text');
    const detailedResultsContainer = document.getElementById('detailed-results-container');

    // Utility functions
    function showLoading() {
        loadingSpinner.classList.remove('hidden');
    }

    function hideLoading() {
        loadingSpinner.classList.add('hidden');
    }

    function showView(view) {
        [selectionView, quizView, resultsView].forEach(v => v.classList.add('hidden'));
        view.classList.remove('hidden');
        view.classList.add('fade-in');
    }

    function updateProgress() {
        const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
        progressBar.style.width = `${progress}%`;
        questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // --- Core Functions ---

    function fetchAndDisplayQuizzes() {
        const quizListContainer = document.getElementById('quiz-list-container');
        showLoading();
        
        fetch('/api/quizzes')
            .then(response => response.json())
            .then(quizzes => {
                hideLoading();
                
                if (quizzes.length === 0) {
                    quizListContainer.innerHTML = `
                        <div style="text-align: center; padding: 2rem; color: #718096;">
                            <h3>No quizzes available</h3>
                            <p>Check back later for new quizzes!</p>
                        </div>
                    `;
                    return;
                }
                
                quizzes.forEach((quiz, index) => {
                    const quizItem = document.createElement('div');
                    quizItem.className = 'quiz-item slide-in';
                    quizItem.style.animationDelay = `${index * 0.1}s`;
                    
                    const title = document.createElement('span');
                    title.textContent = quiz.title;
                    
                    const startButton = document.createElement('button');
                    startButton.innerHTML = '🚀 Start Quiz';
                    startButton.addEventListener('click', () => startQuiz(quiz.id));
                    
                    quizItem.appendChild(title);
                    quizItem.appendChild(startButton);
                    quizListContainer.appendChild(quizItem);
                });
            })
            .catch(error => {
                hideLoading();
                console.error('Error fetching quizzes:', error);
                quizListContainer.innerHTML = `
                    <div style="text-align: center; padding: 2rem; color: #e53e3e;">
                        <h3>Error loading quizzes</h3>
                        <p>Please try refreshing the page</p>
                    </div>
                `;
            });
    }

    async function startQuiz(quizId) {
        try {
            showLoading();
            activeQuizId = quizId;
            
            const response = await fetch(`/api/quizzes/${quizId}/questions`);
            if (!response.ok) throw new Error('Failed to load quiz');
            
            currentQuestions = await response.json();
            currentQuestionIndex = 0;
            selectedAnswers = {};
            quizStartTime = Date.now();
            
            hideLoading();
            showView(quizView);
            
            renderCurrentQuestion();
            startTimer();
            updateProgress();
        } catch (error) {
            hideLoading();
            alert('Error loading quiz. Please try again.');
            console.error('Error starting quiz:', error);
        }
    }
    
    function startTimer() {
        timeRemaining = 300; // 5 minutes
        updateTimerDisplay();

        timerInterval = setInterval(() => {
            timeRemaining--;
            updateTimerDisplay();

            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                showTimeUpModal();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        timerDisplay.innerHTML = `⏰ Time Left: ${formatTime(timeRemaining)}`;
        
        // Change color based on remaining time
        if (timeRemaining <= 60) {
            timerDisplay.style.background = 'linear-gradient(135deg, #fed7d7, #feb2b2)';
            timerDisplay.style.borderColor = '#fc8181';
        } else if (timeRemaining <= 120) {
            timerDisplay.style.background = 'linear-gradient(135deg, #fef5e7, #fed7aa)';
            timerDisplay.style.borderColor = '#f6ad55';
        }
    }

    function showTimeUpModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        `;
        
        modal.innerHTML = `
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 12px;
                text-align: center;
                max-width: 400px;
                margin: 20px;
            ">
                <h2 style="color: #e53e3e; margin-bottom: 1rem;">⏰ Time's Up!</h2>
                <p style="margin-bottom: 2rem;">Your quiz will be submitted automatically.</p>
                <button onclick="this.parentElement.parentElement.remove(); submitQuiz();" 
                        style="background: #e53e3e;">
                    Submit Quiz
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    function renderCurrentQuestion() {
        const question = currentQuestions[currentQuestionIndex];
        questionText.textContent = question.text;
        questionText.classList.add('fade-in');
        
        optionsContainer.innerHTML = '';
        optionsContainer.classList.add('fade-in');

        question.options.forEach((option, index) => {
            const label = document.createElement('label');
            label.classList.add('slide-in');
            label.style.animationDelay = `${index * 0.1}s`;
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'option';
            radio.value = option.id;

            if (selectedAnswers[question.id] === option.id) {
                radio.checked = true;
            }

            const span = document.createElement('span');
            span.textContent = option.text;

            label.appendChild(radio);
            label.appendChild(span);
            optionsContainer.appendChild(label);
        });

        // Update navigation buttons
        prevButton.disabled = currentQuestionIndex === 0;
        
        if (currentQuestionIndex === currentQuestions.length - 1) {
            nextButton.classList.add('hidden');
            submitButton.classList.remove('hidden');
        } else {
            nextButton.classList.remove('hidden');
            submitButton.classList.add('hidden');
        }

        updateProgress();
    }

    async function submitQuiz() {
        try {
            showLoading();
            clearInterval(timerInterval);
            
            const answersPayload = Object.keys(selectedAnswers).map(questionId => {
                return {
                    questionId: parseInt(questionId),
                    selectedOptionId: selectedAnswers[questionId]
                };
            });

            const response = await fetch(`/api/quizzes/${activeQuizId}/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers: answersPayload })
            });

            if (!response.ok) throw new Error('Failed to submit quiz');

            const result = await response.json();
            const timeTaken = Math.floor((Date.now() - quizStartTime) / 1000);
            result.timeTaken = timeTaken;
            
            hideLoading();
            displayResults(result);
        } catch (error) {
            hideLoading();
            alert('Error submitting quiz. Please try again.');
            console.error('Error submitting quiz:', error);
        }
    }

    function displayResults(result) {
        showView(resultsView);
        
        const percentage = Math.round((result.score / result.total) * 100);
        const timeTaken = result.timeTaken ? formatTime(result.timeTaken) : 'N/A';
        
        // Create performance message
        let performanceMessage = '';
        let performanceEmoji = '';
        
        if (percentage >= 90) {
            performanceMessage = 'Outstanding! 🌟';
            performanceEmoji = '🏆';
        } else if (percentage >= 80) {
            performanceMessage = 'Great job! 👏';
            performanceEmoji = '🎉';
        } else if (percentage >= 70) {
            performanceMessage = 'Good work! 👍';
            performanceEmoji = '✅';
        } else if (percentage >= 60) {
            performanceMessage = 'Not bad! 📚';
            performanceEmoji = '📖';
        } else {
            performanceMessage = 'Keep practicing! 💪';
            performanceEmoji = '🎯';
        }

        scoreText.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">${performanceEmoji}</div>
            <div style="font-size: 1.8rem; margin-bottom: 0.5rem;">${performanceMessage}</div>
            <div style="font-size: 1.3rem;">You scored ${result.score} out of ${result.total} (${percentage}%)</div>
            <div style="font-size: 1rem; margin-top: 1rem; opacity: 0.8;">Time taken: ${timeTaken}</div>
        `;

        detailedResultsContainer.innerHTML = '';

        result.results.forEach((item, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item slide-in';
            resultItem.style.animationDelay = `${index * 0.1}s`;
            resultItem.classList.add(item.isCorrect ? 'correct' : 'incorrect');

            const statusIcon = item.isCorrect ? '✅' : '❌';
            
            resultItem.innerHTML = `
                <p><strong>${statusIcon} ${item.questionText}</strong></p>
                <p style="color: ${item.isCorrect ? '#22543d' : '#c53030'};">
                    Your answer: ${item.userAnswer}
                </p>
                ${!item.isCorrect ? `<p style="color: #22543d;">Correct answer: ${item.correctAnswer}</p>` : ''}
            `;
            
            detailedResultsContainer.appendChild(resultItem);
        });
    }

    // --- Event Listeners ---
    
    optionsContainer.addEventListener('change', (event) => {
        const questionId = currentQuestions[currentQuestionIndex].id;
        const optionId = parseInt(event.target.value);
        selectedAnswers[questionId] = optionId;
        
        // Add visual feedback
        event.target.closest('label').style.transform = 'scale(1.02)';
        setTimeout(() => {
            event.target.closest('label').style.transform = '';
        }, 150);
    });

    prevButton.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderCurrentQuestion();
        }
    });

    nextButton.addEventListener('click', () => {
        if (currentQuestionIndex < currentQuestions.length - 1) {
            currentQuestionIndex++;
            renderCurrentQuestion();
        }
    });

    submitButton.addEventListener('click', () => {
        const unansweredQuestions = currentQuestions.filter(q => !selectedAnswers[q.id]);
        
        if (unansweredQuestions.length > 0) {
            const confirmSubmit = confirm(
                `You have ${unansweredQuestions.length} unanswered question(s). ` +
                'Are you sure you want to submit?'
            );
            if (!confirmSubmit) return;
        }
        
        submitQuiz();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
        if (quizView.classList.contains('hidden')) return;
        
        switch(event.key) {
            case 'ArrowLeft':
                if (!prevButton.disabled) prevButton.click();
                break;
            case 'ArrowRight':
                if (!nextButton.classList.contains('hidden')) nextButton.click();
                break;
            case 'Enter':
                if (!submitButton.classList.contains('hidden')) submitButton.click();
                break;
            case '1':
            case '2':
            case '3':
            case '4':
                const optionIndex = parseInt(event.key) - 1;
                const options = optionsContainer.querySelectorAll('input[type="radio"]');
                if (options[optionIndex]) {
                    options[optionIndex].checked = true;
                    options[optionIndex].dispatchEvent(new Event('change'));
                }
                break;
        }
    });

    // --- Initial Load ---
    fetchAndDisplayQuizzes();
});