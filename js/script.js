document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const subjectButtons = document.querySelectorAll('.subject-btn');
    const subjectsContainer = document.querySelector('.subjects');
    const quizContainer = document.querySelector('.quiz-container');
    const resultContainer = document.querySelector('.result-container');
    const questionElement = document.querySelector('.question');
    const optionsContainer = document.querySelector('.options');
    const explanationElement = document.querySelector('.explanation');
    const nextButton = document.querySelector('.next-btn');
    const progressBar = document.querySelector('.progress-bar');
    const currentQuestionElement = document.querySelector('.progress-text .current');
    const totalQuestionsElement = document.querySelector('.progress-text .total');
    const scoreElement = document.querySelector('.score span:first-child');
    const totalQuestionsScoreElement = document.querySelector('.score span:last-child');
    const restartButton = document.querySelector('.restart-btn');
    const subjectTitle = document.querySelector('.subject');
    let scoreDisplay; // Will be initialized in init()

    // Quiz state
    let currentSubject = '';
    let currentQuestionIndex = 0;
    let score = 0;
    let questions = [];
    let canAnswer = true;
    let currentScore = 0;

    // Initialize the app
    function init() {
        // Initialize score display
        scoreDisplay = document.querySelector('.score-value');
        
        // Add event listeners
        subjectButtons.forEach(button => {
            button.addEventListener('click', startQuiz);
        });
        
        nextButton.addEventListener('click', loadNextQuestion);
        restartButton.addEventListener('click', resetQuiz);
        
        // Initialize score display
        updateScoreDisplay();
    }

    // Start the quiz with the selected subject
    function startQuiz(e) {
        currentSubject = e.target.dataset.subject;
        questions = [...quizData[currentSubject]];
        
        // Shuffle questions for variety
        shuffleArray(questions);
        
        // Reset quiz state
        currentQuestionIndex = 0;
        score = 0;
        currentScore = 0;
        updateScoreDisplay();
        
        // Format subject name for display
        function formatSubject(subject) {
            if (subject === 'generalKnowledge') return 'General Knowledge';
            return subject.replace(/([A-Z])/g, ' $1').trim();
        }
        
        // Update UI
        const displaySubject = formatSubject(currentSubject);
        subjectTitle.textContent = `Subject: ${displaySubject}`;
        subjectsContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        
        // Load the first question
        loadQuestion();
    }

    // Load the current question
    function loadQuestion() {
        resetState();
        const currentQuestion = questions[currentQuestionIndex];
        const questionNumber = currentQuestionIndex + 1;
        const totalQuestions = questions.length;
        
        // Update progress
        currentQuestionElement.textContent = questionNumber;
        totalQuestionsElement.textContent = totalQuestions;
        const progress = (questionNumber / totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Set question text
        questionElement.textContent = currentQuestion.question;
        
        // Create and append options
        currentQuestion.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('option');
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            optionElement.addEventListener('click', selectAnswer);
            optionsContainer.appendChild(optionElement);
        });
        
        // Hide next button until an answer is selected
        nextButton.classList.add('hidden');
        explanationElement.classList.add('hidden');
        
        // Allow answering
        canAnswer = true;
    }

    // Update score display with animation
    function updateScoreDisplay() {
        if (!scoreDisplay) return; // Safety check
        scoreDisplay.textContent = currentScore;
        scoreDisplay.classList.add('score-update');
        
        // Remove animation class after it completes
        setTimeout(() => {
            if (scoreDisplay) { // Another safety check
                scoreDisplay.classList.remove('score-update');
            }
        }, 500);
    }

    // Handle answer selection
    function selectAnswer(e) {
        if (!canAnswer) return;
        
        const selectedOption = e.target;
        const selectedIndex = parseInt(selectedOption.dataset.index);
        const currentQuestion = questions[currentQuestionIndex];
        const correctIndex = currentQuestion.answer;
        
        // Disable further selection
        canAnswer = false;
        
        // Add selected class
        selectedOption.classList.add('selected');
        
        // Check if answer is correct
        if (selectedIndex === correctIndex) {
            selectedOption.classList.add('correct');
            score++;
            currentScore += 10; // Add 10 points for correct answer
            updateScoreDisplay();
        } else {
            selectedOption.classList.add('wrong');
            // Highlight the correct answer
            const options = document.querySelectorAll('.option');
            options[correctIndex].classList.add('correct');
            // Add a small point for trying (optional)
            currentScore = Math.max(0, currentScore - 2); // Deduct 2 points for wrong answer
            updateScoreDisplay();
        }
        
        // Show explanation
        explanationElement.textContent = currentQuestion.explanation;
        explanationElement.classList.remove('hidden');
        
        // Show next button
        nextButton.classList.remove('hidden');
        
        // Disable all options
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });
    }

    // Load the next question or show results
    function loadNextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }

    // Get the appropriate result message based on score
    function getResultMessage() {
        const percentage = (score / questions.length) * 100;
        
        if (percentage >= 90) {
            return '🎉 Excellent! You really know your stuff!';
        } else if (percentage >= 70) {
            return '👍 Good job! You have a solid understanding.';
        } else if (percentage >= 50) {
            return '👏 Not bad! A little more practice and you\'ll be great!';
        } else {
            return '💪 Keep practicing! You\'ll get better with time!';
        }
    }

    // Show quiz results
    function showResults() {
        quizContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        
        scoreElement.textContent = score;
        totalQuestionsScoreElement.textContent = questions.length;
        
        // Display result message
        const resultMessage = document.createElement('p');
        resultMessage.className = 'result-message';
        resultMessage.textContent = getResultMessage();
        resultContainer.insertBefore(resultMessage, resultContainer.querySelector('button'));
    }

    // Reset the quiz state
    function resetState() {
        // Clear previous options
        while (optionsContainer.firstChild) {
            optionsContainer.removeChild(optionsContainer.firstChild);
        }
        
        // Reset styles
        explanationElement.textContent = '';
        nextButton.classList.add('hidden');
        
        // Remove any existing result message
        const existingMessage = document.querySelector('.result-message');
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // Reset the entire quiz
    function resetQuiz() {
        // Reset state
        currentQuestionIndex = 0;
        score = 0;
        currentScore = 0;
        questions = [];
        
        // Reset UI
        subjectsContainer.classList.remove('hidden');
        quizContainer.classList.add('hidden');
        resultContainer.classList.add('hidden');
        subjectTitle.textContent = 'Select a subject to begin';
        updateScoreDisplay();
    }

    // Helper function to shuffle an array (Fisher-Yates algorithm)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Helper function to capitalize the first letter of a string
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    // Initialize the application
    init();
});
