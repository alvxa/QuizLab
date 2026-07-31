const subjectQuestions = {
    'World Capitals': [
        { q: 'What is the capital of France?', options: ['London', 'Paris', 'Berlin', 'Madrid'], correct: 1, answer: 'Paris' },
        { q: 'What is the capital of Japan?', options: ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'], correct: 2, answer: 'Tokyo' },
        { q: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], correct: 2, answer: 'Canberra' },
        { q: 'What is the capital of Brazil?', options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], correct: 2, answer: 'Brasília' },
        { q: 'What is the capital of India?', options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'], correct: 1, answer: 'Delhi' },
        { q: 'What is the capital of Egypt?', options: ['Alexandria', 'Cairo', 'Luxor', 'Giza'], correct: 1, answer: 'Cairo' },
        { q: 'What is the capital of Russia?', options: ['Saint Petersburg', 'Moscow', 'Novosibirsk', 'Vladivostok'], correct: 1, answer: 'Moscow' },
        { q: 'What is the capital of South Africa?', options: ['Cape Town', 'Johannesburg', 'Pretoria', 'Durban'], correct: 2, answer: 'Pretoria' }
    ],
    'Physics': [
        { q: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correct: 1, answer: 'Newton' },
        { q: 'What is the speed of light in vacuum?', options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10¹⁰ m/s', '3×10⁴ m/s'], correct: 0, answer: '3×10⁸ m/s' },
        { q: 'Which particle has a negative charge?', options: ['Proton', 'Neutron', 'Electron', 'Positron'], correct: 2, answer: 'Electron' },
        { q: 'What is the formula for kinetic energy?', options: ['½mv²', 'mgh', '½kx²', 'mc²'], correct: 0, answer: '½mv²' },
        { q: 'What is the SI unit of pressure?', options: ['Newton', 'Pascal', 'Joule', 'Watt'], correct: 1, answer: 'Pascal' },
        { q: 'Which law states F = ma?', options: ['Newton\'s First', 'Newton\'s Second', 'Newton\'s Third', 'Law of Gravity'], correct: 1, answer: 'Newton\'s Second' },
        { q: 'What is the wavelength of red light?', options: ['~400 nm', '~500 nm', '~700 nm', '~900 nm'], correct: 2, answer: '~700 nm' },
        { q: 'What is the boiling point of water in Kelvin?', options: ['273 K', '373 K', '473 K', '573 K'], correct: 1, answer: '373 K' }
    ],
    'Biology': [
        { q: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi'], correct: 2, answer: 'Mitochondria' },
        { q: 'What is the largest organ in the human body?', options: ['Liver', 'Brain', 'Skin', 'Heart'], correct: 2, answer: 'Skin' },
        { q: 'What is the chemical formula for glucose?', options: ['C₆H₁₂O₆', 'C₁₂H₂₂O₁₁', 'C₃H₆O₃', 'C₆H₁₀O₅'], correct: 0, answer: 'C₆H₁₂O₆' },
        { q: 'Which blood type is the universal donor?', options: ['A', 'B', 'AB', 'O'], correct: 3, answer: 'O' },
        { q: 'What is the function of hemoglobin?', options: ['Carry oxygen', 'Fight infection', 'Digest food', 'Store energy'], correct: 0, answer: 'Carry oxygen' },
        { q: 'How many chromosomes do humans have?', options: ['23', '46', '44', '48'], correct: 1, answer: '46' },
        { q: 'What is the smallest unit of life?', options: ['Atom', 'Molecule', 'Cell', 'Tissue'], correct: 2, answer: 'Cell' },
        { q: 'Which vitamin is produced by sunlight?', options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'], correct: 3, answer: 'Vitamin D' }
    ],
    'Chemistry': [
        { q: 'What is the chemical symbol for gold?', options: ['Gd', 'Au', 'Ag', 'Fe'], correct: 1, answer: 'Au' },
        { q: 'What is the pH of pure water?', options: ['5', '6', '7', '8'], correct: 2, answer: '7' },
        { q: 'What is the atomic number of carbon?', options: ['4', '6', '8', '12'], correct: 1, answer: '6' },
        { q: 'What is the chemical formula for salt?', options: ['NaCl', 'KCl', 'CaCO₃', 'NaHCO₃'], correct: 0, answer: 'NaCl' },
        { q: 'Which gas is most abundant in the atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'], correct: 2, answer: 'Nitrogen' },
        { q: 'What is the smallest particle of an element?', options: ['Atom', 'Molecule', 'Ion', 'Proton'], correct: 0, answer: 'Atom' },
        { q: 'What is the chemical symbol for silver?', options: ['Si', 'Ag', 'Au', 'Sr'], correct: 1, answer: 'Ag' },
        { q: 'What is the formula for sulfuric acid?', options: ['HCl', 'H₂SO₄', 'HNO₃', 'H₂CO₃'], correct: 1, answer: 'H₂SO₄' }
    ],
    'Mathematics': [
        { q: 'What is the square root of 144?', options: ['10', '11', '12', '13'], correct: 2, answer: '12' },
        { q: 'What is 7 × 8?', options: ['48', '56', '64', '72'], correct: 1, answer: '56' },
        { q: 'What is the value of pi (π) to two decimals?', options: ['3.12', '3.14', '3.16', '3.18'], correct: 1, answer: '3.14' },
        { q: 'What is 2³?', options: ['6', '8', '9', '12'], correct: 1, answer: '8' },
        { q: 'What is the sum of angles in a triangle?', options: ['90°', '180°', '270°', '360°'], correct: 1, answer: '180°' },
        { q: 'What is 20% of 150?', options: ['20', '25', '30', '35'], correct: 2, answer: '30' },
        { q: 'What is the square of 9?', options: ['18', '27', '72', '81'], correct: 3, answer: '81' },
        { q: 'What is the cube root of 27?', options: ['2', '3', '4', '5'], correct: 1, answer: '3' }
    ],
    'History': [
        { q: 'In which year did WWII end?', options: ['1944', '1945', '1946', '1947'], correct: 1, answer: '1945' },
        { q: 'Who was the first US President?', options: ['Adams', 'Jefferson', 'Washington', 'Lincoln'], correct: 2, answer: 'Washington' },
        { q: 'When did the French Revolution begin?', options: ['1776', '1789', '1799', '1804'], correct: 1, answer: '1789' },
        { q: 'Which empire was ruled by Genghis Khan?', options: ['Roman', 'Mongol', 'Ottoman', 'Persian'], correct: 1, answer: 'Mongol' },
        { q: 'Who wrote the Declaration of Independence?', options: ['Jefferson', 'Adams', 'Franklin', 'Hamilton'], correct: 0, answer: 'Jefferson' },
        { q: 'What year was the United Nations founded?', options: ['1944', '1945', '1946', '1947'], correct: 1, answer: '1945' },
        { q: 'Which civilization built Machu Picchu?', options: ['Aztec', 'Maya', 'Inca', 'Olmec'], correct: 2, answer: 'Inca' },
        { q: 'Who was the first woman to fly solo across the Atlantic?', options: ['Earhart', 'Coleman', 'Johnson', 'Ride'], correct: 0, answer: 'Earhart' }
    ],
    'Geography': [
        { q: 'Which is the largest ocean?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correct: 3, answer: 'Pacific' },
        { q: 'What is the longest river in the world?', options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'], correct: 1, answer: 'Nile' },
        { q: 'Which is the smallest continent?', options: ['Europe', 'Australia', 'Antarctica', 'South America'], correct: 1, answer: 'Australia' },
        { q: 'What is the highest mountain on Earth?', options: ['K2', 'Everest', 'Kangchenjunga', 'Lhotse'], correct: 1, answer: 'Everest' },
        { q: 'Which country has the most natural lakes?', options: ['Canada', 'Russia', 'Finland', 'USA'], correct: 0, answer: 'Canada' },
        { q: 'What is the largest desert in the world?', options: ['Gobi', 'Sahara', 'Kalahari', 'Atacama'], correct: 1, answer: 'Sahara' },
        { q: 'Which country has the most population?', options: ['India', 'China', 'USA', 'Indonesia'], correct: 0, answer: 'India' },
        { q: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], correct: 2, answer: 'Canberra' }
    ],
    'Literature': [
        { q: 'Who wrote "Romeo and Juliet"?', options: ['Shakespeare', 'Dickens', 'Hemingway', 'Austen'], correct: 0, answer: 'Shakespeare' },
        { q: 'Who wrote "1984"?', options: ['Orwell', 'Huxley', 'Bradbury', 'Zamyatin'], correct: 0, answer: 'Orwell' },
        { q: 'What is the first book of the Bible?', options: ['Exodus', 'Leviticus', 'Genesis', 'Deuteronomy'], correct: 2, answer: 'Genesis' },
        { q: 'Who wrote "Pride and Prejudice"?', options: ['Bronte', 'Austen', 'Eliot', 'Woolf'], correct: 1, answer: 'Austen' },
        { q: 'What is the name of the Greek epic poem by Homer about the Trojan War?', options: ['Odyssey', 'Iliad', 'Aeneid', 'Metamorphoses'], correct: 1, answer: 'Iliad' },
        { q: 'Who wrote "The Great Gatsby"?', options: ['Fitzgerald', 'Hemingway', 'Steinbeck', 'Faulkner'], correct: 0, answer: 'Fitzgerald' },
        { q: 'What is the first line of "A Tale of Two Cities"?', options: ['Call me Ishmael', 'It was the best of times', 'Happy families are all alike', 'All children grow up'], correct: 1, answer: 'It was the best of times' },
        { q: 'Who wrote "Moby-Dick"?', options: ['Melville', 'Twain', 'Hawthorne', 'Poe'], correct: 0, answer: 'Melville' }
    ],
    'Astronomy': [
        { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1, answer: 'Mars' },
        { q: 'What is the largest planet in our solar system?', options: ['Saturn', 'Jupiter', 'Neptune', 'Uranus'], correct: 1, answer: 'Jupiter' },
        { q: 'What is the closest star to Earth?', options: ['Proxima Centauri', 'Alpha Centauri', 'Sun', 'Betelgeuse'], correct: 2, answer: 'Sun' },
        { q: 'How many planets are in our solar system?', options: ['7', '8', '9', '10'], correct: 1, answer: '8' },
        { q: 'What is the name of the largest moon of Saturn?', options: ['Ganymede', 'Titan', 'Europa', 'Callisto'], correct: 1, answer: 'Titan' },
        { q: 'Which galaxy is the Milky Way\'s nearest major neighbor?', options: ['Andromeda', 'Triangulum', 'Sombrero', 'Whirlpool'], correct: 0, answer: 'Andromeda' },
        { q: 'What is the name of the first artificial satellite?', options: ['Sputnik 1', 'Explorer 1', 'Vanguard 1', 'Sputnik 2'], correct: 0, answer: 'Sputnik 1' },
        { q: 'What is the sun\'s surface temperature?', options: ['~5,500°C', '~10,000°C', '~3,000°C', '~15,000°C'], correct: 0, answer: '~5,500°C' }
    ]
};

// Default questions for subjects without specific ones
const defaultQuestions = [
    { q: 'What is the capital of France?', options: ['London', 'Paris', 'Berlin', 'Madrid'], correct: 1, answer: 'Paris' },
    { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1, answer: 'Mars' },
    { q: 'What is 7 × 8?', options: ['48', '56', '64', '72'], correct: 1, answer: '56' },
    { q: 'Who wrote "Romeo and Juliet"?', options: ['Shakespeare', 'Dickens', 'Hemingway', 'Austen'], correct: 0, answer: 'Shakespeare' },
    { q: 'What is the chemical symbol for water?', options: ['H2O', 'CO2', 'NaCl', 'HCl'], correct: 0, answer: 'H2O' },
    { q: 'Which country has the most natural lakes?', options: ['Canada', 'Russia', 'Finland', 'USA'], correct: 0, answer: 'Canada' },
    { q: 'What is the smallest country in the world?', options: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'], correct: 1, answer: 'Vatican City' },
    { q: 'The Amazon River flows through which country?', options: ['Brazil', 'Peru', 'Colombia', 'Venezuela'], correct: 0, answer: 'Brazil' }
];

const TOTAL = 8;
let currentSubject = 'World Capitals';
let currentDifficulty = 'easy';
let currentIndex = 0;
let points = 0;
let streak = 0;
let bestStreak = 0;
let answered = false;
let totalCorrect = 0;
let quizQuestions = [];
let timerInterval = null;
let timeLeft = 15;
let TIMER_LIMIT = 15;
let gameStarted = false;
let soundEnabled = true;
let isExtremeMode = false;
let timerStarted = false;
let autoAdvanceTimeout = null;

const achievements = {
    first: false,
    streak3: false,
    streak5: false,
    perfect: false,
    explorer: false,
    extreme: false
};

const welcomeOverlay = document.getElementById('welcomeOverlay');
const selectionOverlay = document.getElementById('selectionOverlay');
const playBtn = document.getElementById('playBtn');
const selectionStartBtn = document.getElementById('selectionStartBtn');
const selectionBackBtn = document.getElementById('selectionBackBtn');
const selectionSubjects = document.getElementById('selectionSubjects');
const selectionDifficulties = document.getElementById('selectionDifficulties');
const timerInput = document.getElementById('timerInput');
const presetBtns = document.querySelectorAll('.preset-btn');
const backToSelectionBtn = document.getElementById('backToSelectionBtn');

const questionText = document.getElementById('questionText');
const questionBox = document.getElementById('questionBox');
const optionsContainer = document.getElementById('optionsContainer');
const feedbackMsg = document.getElementById('feedbackMessage');
const resetBtn = document.getElementById('resetBtn');
const pointsDisplay = document.getElementById('pointsDisplay');
const streakDisplay = document.getElementById('streakDisplay');
const streakBonusLabel = document.getElementById('streakBonusLabel');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const timerDisplay = document.getElementById('timerDisplay');
const timerRing = document.getElementById('timerRing');
const achievementElements = document.querySelectorAll('.badge');
const themeToggle = document.getElementById('themeToggle');
const soundToggle = document.getElementById('soundToggle');
const logoTitle = document.getElementById('logoTitle');
const difficultyBadge = document.getElementById('difficultyBadge');
const subjectBadge = document.getElementById('subjectBadge');

const subjectNames = Object.keys(subjectQuestions);

// Add extra subjects with default questions
const extraSubjects = [
    
];

extraSubjects.forEach(s => {
    if (!subjectNames.includes(s)) {
        subjectNames.push(s);
        subjectQuestions[s] = defaultQuestions.map(q => ({ ...q }));
    }
});

let selectedSubject = 'World Capitals';
let selectedDifficulty = 'easy';
let selectedTimer = 15;

function renderSelectionSubjects() {
    selectionSubjects.innerHTML = '';
    const displaySubjects = subjectNames.slice(0, 50);
    displaySubjects.forEach(name => {
        const btn = document.createElement('button');
        btn.className = 'selection-btn' + (name === selectedSubject ? ' active' : '');
        btn.textContent = name;
        btn.dataset.subject = name;
        btn.addEventListener('click', () => {
            selectionSubjects.querySelectorAll('.selection-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSubject = name;
        });
        selectionSubjects.appendChild(btn);
    });
}

function renderSelectionDifficulties() {
    selectionDifficulties.innerHTML = '';
    const diffs = [
        { value: 'easy', label: '🟢 Easy' },
        { value: 'extreme', label: '🔴 Extreme' }
    ];
    diffs.forEach(d => {
        const btn = document.createElement('button');
        btn.className = 'selection-btn' + (d.value === selectedDifficulty ? ' active' : '');
        btn.textContent = d.label;
        btn.dataset.diff = d.value;
        btn.addEventListener('click', () => {
            selectionDifficulties.querySelectorAll('.selection-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedDifficulty = d.value;
        });
        selectionDifficulties.appendChild(btn);
    });
}

// Timer presets
presetBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        presetBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const time = parseInt(this.dataset.time);
        timerInput.value = time;
        selectedTimer = time;
    });
});

timerInput.addEventListener('input', function() {
    let val = parseInt(this.value);
    if (isNaN(val) || val < 1) val = 5;
    if (val > 120) val = 120;
    this.value = val;
    selectedTimer = val;
    presetBtns.forEach(b => b.classList.remove('active'));
});

function startGame() {
    welcomeOverlay.classList.add('hide');
    selectionOverlay.classList.remove('hide');
    renderSelectionSubjects();
    renderSelectionDifficulties();
    // Reset timer display
    timerInput.value = 15;
    selectedTimer = 15;
    presetBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('.preset-btn[data-time="15"]')?.classList.add('active');
}

function startQuiz() {
    currentSubject = selectedSubject;
    currentDifficulty = selectedDifficulty;
    TIMER_LIMIT = parseInt(timerInput.value) || 15;
    if (TIMER_LIMIT < 3) TIMER_LIMIT = 3;
    if (TIMER_LIMIT > 120) TIMER_LIMIT = 120;
    isExtremeMode = currentDifficulty === 'extreme';
    timerStarted = false;

    // Update badges
    updateDifficultyBadge();
    subjectBadge.textContent = currentSubject;

    // Hide selection, show game
    selectionOverlay.classList.add('hide');
    gameStarted = true;

    // Load the quiz
    loadSubject(currentSubject);
}

function goBackToWelcome() {
    selectionOverlay.classList.add('hide');
    welcomeOverlay.classList.remove('hide');
}

function goBackToSelection() {
    clearTimer();
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    gameStarted = false;
    timerStarted = false;
    selectionOverlay.classList.remove('hide');
    // Reset display
    questionText.textContent = 'Select your subject and difficulty to begin';
    optionsContainer.innerHTML = '';
    feedbackMsg.textContent = '✨ choose an option';
    progressFill.style.width = '0%';
    progressText.textContent = '0 / 8';
    timerDisplay.textContent = String(TIMER_LIMIT);
    timerRing.style.setProperty('--progress', '100%');
}

function loadSubject(name) {
    const questions = subjectQuestions[name] || defaultQuestions;
    let qs = [...questions];
    // Shuffle
    for (let i = qs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [qs[i], qs[j]] = [qs[j], qs[i]];
    }
    quizQuestions = qs.slice(0, TOTAL);
    currentIndex = 0;
    points = 0;
    streak = 0;
    bestStreak = 0;
    totalCorrect = 0;
    answered = false;
    achievements.first = false;
    achievements.streak3 = false;
    achievements.streak5 = false;
    achievements.perfect = false;
    achievements.explorer = false;
    achievements.extreme = false;
    updateAchievementUI();
    clearTimer();
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    loadQuestion();
    updateUIStats();
    feedbackMsg.textContent = `🧭 ${name} · ${currentDifficulty} mode`;
}

function loadQuestion() {
    if (currentIndex >= quizQuestions.length) {
        questionText.textContent = "🎉 Quiz complete!";
        optionsContainer.innerHTML = '';
        feedbackMsg.textContent = `✅ Score: ${points}  ·  correct: ${totalCorrect}/${TOTAL}`;
        clearTimer();
        timerDisplay.textContent = '0';
        timerRing.style.setProperty('--progress', '0%');
        updateUIStats();
        checkAchievements();
        if (totalCorrect === TOTAL) fireConfetti();
        return;
    }

    const q = quizQuestions[currentIndex];
    questionText.textContent = q.q;
    optionsContainer.innerHTML = '';

    if (isExtremeMode) {
        // Extreme: typing mode
        const typingArea = document.createElement('div');
        typingArea.className = 'typing-area';
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'typing-input';
        input.placeholder = 'Type your answer...';
        input.id = 'typingInput';
        const submitBtn = document.createElement('button');
        submitBtn.className = 'typing-submit';
        submitBtn.textContent = 'Submit';
        submitBtn.id = 'typingSubmit';
        typingArea.appendChild(input);
        typingArea.appendChild(submitBtn);
        optionsContainer.appendChild(typingArea);

        setTimeout(() => input.focus(), 100);

        const handleTypingSubmit = () => {
            if (answered) return;
            const val = input.value.trim();
            if (!val) return;
            const isCorrect = val.toLowerCase() === q.answer.toLowerCase();
            handleAnswer(isCorrect, q);
            input.disabled = true;
            submitBtn.disabled = true;
            input.style.borderColor = isCorrect ? '#3ba37f' : '#b64a4a';
        };

        submitBtn.addEventListener('click', handleTypingSubmit);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleTypingSubmit();
        });

        answered = false;
        feedbackMsg.textContent = '✏️ Type your answer (case insensitive)';
    } else {
        // Easy: multiple choice with 2-column grid
        const grid = document.createElement('div');
        grid.className = 'options-grid';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.dataset.idx = idx;
            btn.addEventListener('click', () => {
                if (answered) return;
                const isCorrect = (idx === q.correct);
                handleAnswer(isCorrect, q);
                const btns = grid.querySelectorAll('.option-btn');
                btns.forEach((b, i) => {
                    b.disabled = true;
                    if (i === q.correct) b.classList.add('correct');
                    else if (i === idx && !isCorrect) b.classList.add('wrong');
                });
            });
            grid.appendChild(btn);
        });

        optionsContainer.appendChild(grid);
        answered = false;
        feedbackMsg.textContent = '🤔 pick an answer';
    }

    updateUIStats();
    checkAchievements();

    // Start timer only if not started yet
    if (!timerStarted) {
        startTimer();
        timerStarted = true;
    }

    questionBox.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s';
    questionBox.style.transform = 'scale(0.96)';
    questionBox.style.opacity = '0.6';
    requestAnimationFrame(() => {
        questionBox.style.transform = 'scale(1)';
        questionBox.style.opacity = '1';
    });
}

function handleAnswer(isCorrect, q) {
    if (answered) return;
    answered = true;
    if (isCorrect) {
        const bonus = streak >= 3 ? streak : 0;
        const earned = 10 + bonus;
        points += earned;
        streak += 1;
        totalCorrect += 1;
        if (streak > bestStreak) bestStreak = streak;
        feedbackMsg.textContent = `✅ +${earned} pts (${bonus > 0 ? 'bonus +' + bonus : ''})`;
        soundCorrect();
        showFloatingEmoji('🎉');
    } else {
        streak = 0;
        const correctAnswer = q.answer || q.options[q.correct];
        feedbackMsg.textContent = `❌ correct: “${correctAnswer}”`;
        soundWrong();
        showFloatingEmoji('😅');
    }
    clearTimer();
    timerDisplay.textContent = String(TIMER_LIMIT);
    timerRing.style.setProperty('--progress', '100%');
    updateUIStats();
    checkAchievements();

    // Auto-advance to next question after 1.5 seconds
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    autoAdvanceTimeout = setTimeout(() => {
        if (currentIndex < quizQuestions.length - 1) {
            currentIndex++;
            loadQuestion();
            updateUIStats();
        } else {
            // Quiz complete
            currentIndex++;
            loadQuestion();
            updateUIStats();
        }
        autoAdvanceTimeout = null;
    }, 1500);
}

function resetGame() {
    clearTimer();
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    timerStarted = false;
    loadSubject(currentSubject);
}

function startTimer() {
    clearTimer();
    timeLeft = TIMER_LIMIT;
    timerDisplay.textContent = String(timeLeft);
    timerRing.style.setProperty('--progress', '100%');
    timerInterval = setInterval(() => {
        timeLeft--;
        const pct = (timeLeft / TIMER_LIMIT) * 100;
        timerRing.style.setProperty('--progress', pct + '%');
        timerDisplay.textContent = String(timeLeft);
        if (timeLeft <= 3 && timeLeft > 0) playTone(600, 0.08, 'square', 0.04);
        if (timeLeft <= 0) {
            clearTimer();
            if (!answered && currentIndex < quizQuestions.length) {
                const q = quizQuestions[currentIndex];
                const correctAnswer = q.answer || q.options[q.correct];
                if (isExtremeMode) {
                    const input = document.getElementById('typingInput');
                    const submit = document.getElementById('typingSubmit');
                    if (input) { input.disabled = true;
                        input.style.borderColor = '#b64a4a'; }
                    if (submit) submit.disabled = true;
                } else {
                    const grid = optionsContainer.querySelector('.options-grid');
                    if (grid) {
                        const btns = grid.querySelectorAll('.option-btn');
                        btns.forEach(b => b.disabled = true);
                        btns.forEach((btn, i) => { if (i === q.correct) btn.classList.add('correct'); });
                    }
                }
                streak = 0;
                feedbackMsg.textContent = `⏰ time out! correct: “${correctAnswer}”`;
                answered = true;
                soundTimeout();
                showFloatingEmoji('⏰');
                updateUIStats();
                checkAchievements();

                // Auto-advance after timeout
                if (autoAdvanceTimeout) {
                    clearTimeout(autoAdvanceTimeout);
                    autoAdvanceTimeout = null;
                }
                autoAdvanceTimeout = setTimeout(() => {
                    if (currentIndex < quizQuestions.length - 1) {
                        currentIndex++;
                        loadQuestion();
                        updateUIStats();
                    } else {
                        currentIndex++;
                        loadQuestion();
                        updateUIStats();
                    }
                    autoAdvanceTimeout = null;
                }, 1500);
            }
        }
    }, 1000);
}

function clearTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

const audioCtx = new(window.AudioContext || window.webkitAudioContext)();

function playTone(freq, duration, type = 'sine', vol = 0.2) {
    if (!soundEnabled) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
}

function soundCorrect() {
    playTone(880, 0.15, 'sine', 0.25);
    setTimeout(() => playTone(1100, 0.12, 'sine', 0.2), 120);
}

function soundWrong() {
    playTone(300, 0.3, 'sawtooth', 0.15);
}

function soundTimeout() {
    playTone(220, 0.3, 'square', 0.1);
}

function fireConfetti() {
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 80, spread: 50 }), 200);
}

function showFloatingEmoji(emoji) {
    const el = document.createElement('div');
    el.className = 'float-emoji';
    el.textContent = emoji;
    el.style.left = (30 + Math.random() * 40) + '%';
    el.style.top = (30 + Math.random() * 30) + '%';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1300);
}

function updateUIStats() {
    pointsDisplay.textContent = points;
    streakDisplay.textContent = streak;
    const bonus = streak >= 3 ? streak : 0;
    streakBonusLabel.textContent = bonus > 0 ? `+${bonus}` : '+0';
    const done = Math.min(currentIndex, quizQuestions.length);
    const pct = quizQuestions.length ? (done / quizQuestions.length) * 100 : 0;
    progressFill.style.width = Math.min(pct, 100) + '%';
    progressText.textContent = `${done} / ${quizQuestions.length}`;
}

function checkAchievements() {
    if (!achievements.first && currentIndex >= 1) achievements.first = true;
    if (!achievements.streak3 && bestStreak >= 3) achievements.streak3 = true;
    if (!achievements.streak5 && bestStreak >= 5) achievements.streak5 = true;
    if (!achievements.perfect && currentIndex === quizQuestions.length && totalCorrect === quizQuestions.length) achievements.perfect = true;
    if (!achievements.explorer && currentIndex >= 3) achievements.explorer = true;
    if (!achievements.extreme && isExtremeMode && totalCorrect >= 5) achievements.extreme = true;
    updateAchievementUI();
    if (achievements.perfect && currentIndex === quizQuestions.length) fireConfetti();
}

function updateAchievementUI() {
    achievementElements.forEach(el => {
        const key = el.dataset.ach;
        if (key && achievements[key]) {
            el.classList.add('unlocked');
            if (!el.innerHTML.includes('✓')) el.innerHTML += ' ✓';
        } else {
            el.classList.remove('unlocked');
        }
    });
}

function updateDifficultyBadge() {
    const labels = { easy: '🟢 Easy', extreme: '🔴 Extreme' };
    difficultyBadge.textContent = labels[currentDifficulty] || 'Easy';
    difficultyBadge.className = 'difficulty-badge difficulty-' + currentDifficulty;
}

function toggleTheme() {
    document.body.classList.toggle('light');
    localStorage.setItem('quizlabTheme', document.body.classList.contains('light') ? 'light' : 'dark');
}

if (localStorage.getItem('quizlabTheme') === 'light') document.body.classList.add('light');

soundToggle.addEventListener('click', function() {
    soundEnabled = !soundEnabled;
    this.textContent = soundEnabled ? '🔊' : '🔇';
    this.classList.toggle('muted', !soundEnabled);
});


playBtn.addEventListener('click', startGame);
selectionStartBtn.addEventListener('click', startQuiz);
selectionBackBtn.addEventListener('click', goBackToWelcome);
backToSelectionBtn.addEventListener('click', goBackToSelection);
resetBtn.addEventListener('click', resetGame);
themeToggle.addEventListener('click', toggleTheme);

let logoClickCount = 0;
logoTitle.addEventListener('click', function() {
    logoClickCount++;
    if (logoClickCount >= 5) {
        fireConfetti();
        showFloatingEmoji('🎊');
        logoClickCount = 0;
    }
});

const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let w, h;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const particles = [];
const NUM = 80;
for (let i = 0; i < NUM; i++) {
    particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1 + Math.random() * 2,
        alpha: 0.3 + Math.random() * 0.5
    });
}

function drawBg() {
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.5, h * 0.5, w * 0.8);
    grad.addColorStop(0, document.body.classList.contains('light') ? '#dce6ef' : '#142b44');
    grad.addColorStop(1, document.body.classList.contains('light') ? '#b8c9d6' : '#07101e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 201, 72, ${p.alpha * 0.5})`;
        ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(247, 201, 72, ${0.08 * (1 - dist / 150)})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(drawBg);
}
drawBg();

document.addEventListener('keydown', (e) => {
    if (e.key === 'r' || e.key === 'R') resetBtn.click();
    if (e.key === 'Escape') {
        if (!selectionOverlay.classList.contains('hide')) {
            goBackToWelcome();
        } else if (gameStarted) {
            goBackToSelection();
        }
    }
});

updateDifficultyBadge();
subjectBadge.textContent = 'Select a subject';
questionText.textContent = 'Select your subject and difficulty to begin';
timerDisplay.textContent = '15';