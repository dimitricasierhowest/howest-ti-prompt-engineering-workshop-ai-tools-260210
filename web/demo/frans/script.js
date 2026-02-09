const verbsData = {
    "être": {
        present: ["suis", "es", "est", "sommes", "êtes", "sont"],
        subjonctif: ["sois", "sois", "soit", "soyons", "soyez", "soient"]
    },
    "avoir": {
        present: ["ai", "as", "a", "avons", "avez", "ont"],
        subjonctif: ["aie", "aies", "ait", "ayons", "ayez", "aient"]
    },
    "aller": {
        present: ["vais", "vas", "va", "allons", "allez", "vont"],
        subjonctif: ["aille", "ailles", "aille", "allions", "alliez", "aillent"]
    },
    "valoir": {
        present: ["vaux", "vaux", "vaut", "valons", "valez", "valent"],
        subjonctif: ["vaille", "vailles", "vaille", "valions", "valiez", "vaillent"]
    },
    "vouloir": {
        present: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
        subjonctif: ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"]
    },
    "pleuvoir": {
        present: [null, null, "pleut", null, null, null],
        subjonctif: [null, null, "pleuve", null, null, null],
        impersonal: true
    },
    "faire": {
        present: ["fais", "fais", "fait", "faisons", "faites", "font"],
        subjonctif: ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"]
    },
    "pouvoir": {
        present: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
        subjonctif: ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"]
    },
    "savoir": {
        present: ["sais", "sais", "sait", "savons", "savez", "savent"],
        subjonctif: ["sache", "saches", "sache", "sachions", "sachiez", "sachent"]
    },
    "falloir": {
        present: [null, null, "faut", null, null, null],
        subjonctif: [null, null, "faille", null, null, null],
        impersonal: true
    }
};

const pronouns = ["Je / J'", "Tu", "Il / Elle / On", "Nous", "Vous", "Ils / Elles"];
const subjonctifPronouns = ["que je / j'", "que tu", "qu'il / qu'elle / qu'on", "que nous", "que vous", "qu'ils / qu'elles"];

let currentVerb = "être";
let currentTense = "present";

document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    populateVerbSelect();
    setupEventListeners();
    generateExercise();
}

function populateVerbSelect() {
    const select = document.getElementById('verb-select');
    Object.keys(verbsData).forEach(verb => {
        const option = document.createElement('option');
        option.value = verb;
        option.textContent = verb.charAt(0).toUpperCase() + verb.slice(1);
        select.appendChild(option);
    });
}

function setupEventListeners() {
    document.getElementById('verb-select').addEventListener('change', (e) => {
        currentVerb = e.target.value;
        generateExercise();
    });

    const tenseRadios = document.getElementsByName('tense');
    tenseRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentTense = e.target.value;
            updateModeStyle();
            generateExercise();
        });
    });

    document.getElementById('check-btn').addEventListener('click', checkAnswers);
    document.getElementById('show-answer-btn').addEventListener('click', showAnswers);
}

function updateModeStyle() {
    if (currentTense === 'subjonctif') {
        document.body.classList.add('subjunctive-mode');
    } else {
        document.body.classList.remove('subjunctive-mode');
    }
}

function generateExercise() {
    const container = document.getElementById('exercise-area');
    container.innerHTML = '';

    // Clear result message
    document.getElementById('result-message').textContent = '';
    document.getElementById('result-message').className = 'result-message';

    const verbInfo = verbsData[currentVerb];
    const conjugations = verbInfo[currentTense];
    const isImpersonal = verbInfo.impersonal;

    const pronounList = currentTense === 'subjonctif' ? subjonctifPronouns : pronouns;

    conjugations.forEach((conjugation, index) => {
        if (isImpersonal && conjugation === null) return;

        const row = document.createElement('div');
        row.className = 'conjugation-row';

        const label = document.createElement('span');
        label.className = 'person-label';

        // Handle J' vs Je special case a bit more nicely if needed, but generic label works for now
        // For subjunctive, the pronouns array already has "que..."
        label.textContent = pronounList[index];

        const inputWrapper = document.createElement('div');
        inputWrapper.className = 'input-wrapper';

        const input = document.createElement('input');
        input.type = 'text';
        input.dataset.index = index;
        input.placeholder = '...';
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') checkAnswers();
        });

        const feedback = document.createElement('span');
        feedback.className = 'feedback-text';

        inputWrapper.appendChild(input);
        inputWrapper.appendChild(feedback);

        row.appendChild(label);
        row.appendChild(inputWrapper);

        container.appendChild(row);
    });

    // Focus first input
    const firstInput = container.querySelector('input');
    if (firstInput) firstInput.focus();
}

function normalizeInput(str) {
    return str.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function checkAnswers() {
    const inputs = document.querySelectorAll('.exercise-area input');
    let allCorrect = true;
    let correctCount = 0;

    const verbInfo = verbsData[currentVerb];
    const correctConjugations = verbInfo[currentTense];

    inputs.forEach(input => {
        const index = parseInt(input.dataset.index);
        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = correctConjugations[index];

        // Simple normalization for comparison (ignoring case is already done)
        // We might want to be strict about accents in French learning, so let's keep accents essential.
        // But let's allow "J'ai" or just "ai" ? Prompt implies filling in. Usually just the verb form.

        const inputWrapper = input.parentElement;
        const feedback = inputWrapper.querySelector('.feedback-text');

        if (userAnswer === correctAnswer) {
            input.classList.add('correct');
            input.classList.remove('incorrect');
            feedback.textContent = '✓';
            feedback.style.color = 'var(--success-color)';
            inputWrapper.classList.add('show-feedback');
            correctCount++;
        } else {
            input.classList.add('incorrect');
            input.classList.remove('correct');
            feedback.textContent = `✗ ${correctAnswer}`;
            feedback.style.color = 'var(--accent-color)';
            inputWrapper.classList.add('show-feedback');
            allCorrect = false;
        }
    });

    const resultMsg = document.getElementById('result-message');
    if (allCorrect) {
        resultMsg.textContent = "Bravo ! Tout est correct.";
        resultMsg.style.color = "var(--success-color)";
    } else {
        resultMsg.textContent = `Vous avez ${correctCount} sur ${inputs.length} correct. Essayez encore !`;
        resultMsg.style.color = "var(--accent-color)";
    }
}

function showAnswers() {
    const inputs = document.querySelectorAll('.exercise-area input');
    const verbInfo = verbsData[currentVerb];
    const correctConjugations = verbInfo[currentTense];

    inputs.forEach(input => {
        const index = parseInt(input.dataset.index);
        input.value = correctConjugations[index];
        input.classList.remove('correct', 'incorrect');
        input.parentElement.classList.remove('show-feedback');
    });

    document.getElementById('result-message').textContent = "Voici les réponses.";
    document.getElementById('result-message').style.color = "var(--text-color)";
}
