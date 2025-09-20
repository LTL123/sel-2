// Global variables
let currentLanguage = 'en';
let ratingBefore = null;
let ratingNow = null;
let countingNumber = 1;
let countingSequence = [];
let gameActive = false;

// Initialize all interactive features
document.addEventListener('DOMContentLoaded', function() {
    initializeRatingSystem();
    initializeQuiz();
    initializeCountingGame();
});

// Rating System (Activity 1)
function initializeRatingSystem() {
    const ratingBeforeButtons = document.querySelectorAll('#rating-before .rating-btn');
    const ratingNowButtons = document.querySelectorAll('#rating-now .rating-btn');
    
    ratingBeforeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            ratingBefore = parseInt(btn.dataset.value);
            updateRatingButtons(ratingBeforeButtons, btn);
            checkRatingCompletion();
        });
    });
    
    ratingNowButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            ratingNow = parseInt(btn.dataset.value);
            updateRatingButtons(ratingNowButtons, btn);
            checkRatingCompletion();
        });
    });
}

function updateRatingButtons(buttons, selectedBtn) {
    buttons.forEach(btn => btn.classList.remove('selected'));
    selectedBtn.classList.add('selected');
}

function checkRatingCompletion() {
    if (ratingBefore !== null && ratingNow !== null) {
        showImprovementResult();
    }
}

function showImprovementResult() {
    const improvementResult = document.getElementById('improvement-result');
    const improvementText = document.getElementById('improvement-text');
    const improvement = ratingNow - ratingBefore;
    
    let message = '';
    if (currentLanguage === 'en') {
        if (improvement > 0) {
           
            message = `Amazing! You improved by ${improvement} point${improvement > 1 ? 's' : ''}! This shows your brain has grown through practice.太棒了！你提高了${improvement}分！这表明你的大脑通过练习得到了成长。`;
        } else if (improvement === 0) {
            message = `You maintained your skill level. Keep practicing to continue growing your brain!保持你的技能水平。继续练习以继续发展你的大脑！`;
        } else {
            message = `That's okay! Sometimes we feel less confident, but your brain is still growing with practice.没关系！有时我们会感到不太自信，但你的大脑仍在通过练习成长。`;
        }
    } else {
        if (improvement > 0) {
            message = `太棒了！你提高了${improvement}分！这表明你的大脑通过练习得到了成长。`;
        } else if (improvement === 0) {
            message = `你保持了你的技能水平。继续练习以继续发展你的大脑！`;
        } else {
            message = `没关系！有时我们会感到不太自信，但你的大脑仍在通过练习成长。`;
        }
    }
    
    improvementText.textContent = message;
    improvementResult.style.display = 'block';
}

// Quiz System (Activity 3)
function initializeQuiz() {
    const quizItems = document.querySelectorAll('.quiz-item');
    
    quizItems.forEach(item => {
        const buttons = item.querySelectorAll('.quiz-btn');
        const correctAnswer = item.dataset.answer === 'true';
        
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const isTrue = btn.classList.contains('true-btn');
                const isCorrect = isTrue === correctAnswer;
                
                // Disable all buttons in this item
                buttons.forEach(b => b.style.pointerEvents = 'none');
                
                // Show result
                if (isCorrect) {
                    btn.classList.add('correct');
                    showQuizFeedback(item, true);
                } else {
                    btn.classList.add('incorrect');
                    // Also highlight the correct answer
                    const correctBtn = correctAnswer ? 
                        item.querySelector('.true-btn') : 
                        item.querySelector('.false-btn');
                    correctBtn.classList.add('correct');
                    showQuizFeedback(item, false);
                }
            });
        });
    });
}

function showQuizFeedback(item, isCorrect) {
    const feedback = item.querySelector('.quiz-feedback');
    const statement = item.querySelector('p').textContent.trim();
    
    let message = '';
    if (currentLanguage === 'en') {
        if (isCorrect) {
            message = 'Correct! ';
            if (statement.includes('born being smart')) {
                message += 'Intelligence and skills can be developed through practice and effort.';
            } else if (statement.includes('neural pathways')) {
                message += 'Practice literally changes your brain by creating new connections.';
            } else if (statement.includes('new things')) {
                message += 'New experiences challenge your brain and help it grow stronger.';
            } else if (statement.includes('mistake')) {
                message += 'Mistakes actually help strengthen neural pathways when we learn from them.';
            }
        } else {
            message = 'Not quite right. ';
            if (statement.includes('born being smart')) {
                message += 'Intelligence and skills can be developed through practice and effort.';
            } else if (statement.includes('neural pathways')) {
                message += 'Practice literally changes your brain by creating new connections.';
            } else if (statement.includes('new things')) {
                message += 'New experiences challenge your brain and help it grow stronger.';
            } else if (statement.includes('mistake')) {
                message += 'Mistakes actually help strengthen neural pathways when we learn from them.';
            }
        }
    } else {
        if (isCorrect) {
            message = '正确！';
            if (statement.includes('天生')) {
                message += '智力和技能可以通过练习和努力来发展。';
            } else if (statement.includes('神经通路')) {
                message += '练习通过创建新的连接真正改变你的大脑。';
            } else if (statement.includes('新事物')) {
                message += '新体验挑战你的大脑并帮助它变得更强。';
            } else if (statement.includes('犯错')) {
                message += '当我们从错误中学习时，错误实际上有助于加强神经通路。';
            }
        } else {
            message = '不太对。';
            if (statement.includes('天生')) {
                message += '智力和技能可以通过练习和努力来发展。';
            } else if (statement.includes('神经通路')) {
                message += '练习通过创建新的连接真正改变你的大脑。';
            } else if (statement.includes('新事物')) {
                message += '新体验挑战你的大脑并帮助它变得更强。';
            } else if (statement.includes('犯错')) {
                message += '当我们从错误中学习时，错误实际上有助于加强神经通路。';
            }
        }
    }
    
    feedback.textContent = message;
    feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.style.display = 'block';
}

// Counting Game (Activity 5)
function initializeCountingGame() {
    const startBtn = document.getElementById('start-counting');
    const resetBtn = document.getElementById('reset-counting');
    const nextBtn = document.getElementById('next-number');
    const skipBtn = document.getElementById('skip-number');
    
    startBtn.addEventListener('click', startCountingGame);
    resetBtn.addEventListener('click', resetCountingGame);
    nextBtn.addEventListener('click', nextNumber);
    skipBtn.addEventListener('click', skipNumber);
}

function startCountingGame() {
    gameActive = true;
    countingNumber = 1;
    countingSequence = [];
    
    document.getElementById('counting-controls').style.display = 'block';
    document.getElementById('start-counting').style.display = 'none';
    
    updateCountingDisplay();
    clearGameFeedback();
}

function resetCountingGame() {
    gameActive = false;
    countingNumber = 1;
    countingSequence = [];
    
    document.getElementById('counting-controls').style.display = 'none';
    document.getElementById('start-counting').style.display = 'inline-block';
    
    updateCountingDisplay();
    clearGameFeedback();
}

function nextNumber() {
    if (!gameActive) return;
    
    if (shouldSkipNumber(countingNumber)) {
        showGameFeedback(false, currentLanguage === 'en' ? 
            `You should skip ${countingNumber}! It's a multiple of 7 or ends with 7.` :
            `你应该跳过${countingNumber}！它是7的倍数或以7结尾。`);
        return;
    }
    
    countingSequence.push(countingNumber);
    countingNumber++;
    updateCountingDisplay();
    
    if (countingSequence.length > 0 && countingSequence.length % 10 === 0) {
        showGameFeedback(true, currentLanguage === 'en' ? 
            'Great job! Keep going!' : '做得很好！继续！');
    }
}

function skipNumber() {
    if (!gameActive) return;
    
    if (!shouldSkipNumber(countingNumber)) {
        showGameFeedback(false, currentLanguage === 'en' ? 
            `You don't need to skip ${countingNumber}. It's not a multiple of 7 and doesn't end with 7.` :
            `你不需要跳过${countingNumber}。它不是7的倍数，也不以7结尾。`);
        return;
    }
    
    countingSequence.push(`[${countingNumber}]`);
    countingNumber++;
    updateCountingDisplay();
    
    showGameFeedback(true, currentLanguage === 'en' ? 
        'Correct! You skipped the right number.' : '正确！你跳过了正确的数字。');
}

function shouldSkipNumber(num) {
    return num % 7 === 0 || num % 10 === 7;
}

function updateCountingDisplay() {
    document.getElementById('current-number').textContent = countingNumber;
    document.getElementById('counting-sequence').textContent = 
        countingSequence.join(', ') || (currentLanguage === 'en' ? 'Start counting...' : '开始数数...');
}

function showGameFeedback(isSuccess, message) {
    const feedback = document.getElementById('game-feedback');
    feedback.textContent = message;
    feedback.className = `game-feedback ${isSuccess ? 'success' : 'error'}`;
    
    setTimeout(() => {
        clearGameFeedback();
    }, 3000);
}

function clearGameFeedback() {
    const feedback = document.getElementById('game-feedback');
    feedback.textContent = '';
    feedback.className = 'game-feedback';
}

// Goal saving functionality removed - no text inputs for teacher presentation mode

// Utility function to add smooth scrolling to activities
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some fun animations when elements come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all activities for animation
document.addEventListener('DOMContentLoaded', () => {
    const activities = document.querySelectorAll('.activity');
    activities.forEach(activity => {
        activity.style.opacity = '0';
        activity.style.transform = 'translateY(20px)';
        activity.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(activity);
    });
});