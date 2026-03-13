// ── SYNTAX HIGHLIGHTER ──────────────────────────────────────────────────────
const PY_KEYWORDS = new Set(['class','def','return','if','elif','else','for','while',
    'in','not','and','or','None','True','False','import','from','pass',
    'continue','break','lambda','is','with','as','try','except','raise','self']);

function syntaxHighlight(code) {
    return code.split('\n').map(line => {
        // blank lines
        if (line.trim() === '') return '';
        // blanked placeholders
        if (line.trim() === '_____') {
            const indent = line.match(/^(\s*)/)[1];
            return indent + '<span class="blank">_____</span>';
        }
        let out = '';
        let i = 0;
        while (i < line.length) {
            // comment
            if (line[i] === '#') {
                out += `<span class="comment">${esc(line.slice(i))}</span>`;
                break;
            }
            // string literals
            if (line[i] === '"' || line[i] === "'") {
                const q = line[i];
                let j = i + 1;
                while (j < line.length && line[j] !== q) {
                    if (line[j] === '\\') j++;
                    j++;
                }
                out += `<span class="string">${esc(line.slice(i, j + 1))}</span>`;
                i = j + 1;
                continue;
            }
            // number
            if (/\d/.test(line[i]) && (i === 0 || /\W/.test(line[i-1]))) {
                let j = i;
                while (j < line.length && /[\d.]/.test(line[j])) j++;
                out += `<span class="num">${esc(line.slice(i, j))}</span>`;
                i = j;
                continue;
            }
            // word (keyword / function / type)
            if (/[a-zA-Z_]/.test(line[i])) {
                let j = i;
                while (j < line.length && /\w/.test(line[j])) j++;
                const word = line.slice(i, j);
                if (PY_KEYWORDS.has(word)) {
                    // function name after def
                    if (word === 'def') {
                        out += `<span class="keyword">def</span>`;
                        i = j;
                        // skip space
                        while (i < line.length && line[i] === ' ') { out += ' '; i++; }
                        let k = i;
                        while (k < line.length && /\w/.test(line[k])) k++;
                        out += `<span class="func">${esc(line.slice(i, k))}</span>`;
                        i = k;
                        continue;
                    }
                    out += `<span class="keyword">${word}</span>`;
                } else if (/^[A-Z]/.test(word)) {
                    out += `<span class="type">${word}</span>`;
                } else {
                    out += word;
                }
                i = j;
                continue;
            }
            out += esc(line[i]);
            i++;
        }
        return out;
    }).join('\n');
}

function esc(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── BLANKING ALGORITHM ───────────────────────────────────────────────────────
function buildLevelData(rawCode, level) {
    const lines = rawCode.split('\n');
    if (level === 1) return lines.map(l => ({ type: 'code', content: l }));
    const STRUCTURAL = /^\s*(class |def |@|#|$)/;
    const blankable = lines
        .map((l, i) => ({ l, i }))
        .filter(({ l }) => !STRUCTURAL.test(l) && l.trim() !== '')
        .map(({ i }) => i);
    const rates = { 2: 0.35, 3: 0.72 };
    const numBlank = Math.round(blankable.length * rates[level]);
    const toBlank = new Set(blankable.slice(0, numBlank));
    return lines.map((line, i) => {
        if (toBlank.has(i)) {
            const indent = line.match(/^(\s*)/)[1];
            const expected = line.trimStart();
            return { type: 'blank', indent, expected };
        }
        return { type: 'code', content: line };
    });
}

function renderMixedCode(levelData) {
    return levelData.map((item, idx) => {
        if (item.type === 'blank') {
            const w = Math.max(item.expected.length + 4, 8);
            const safeExp = item.expected.replace(/"/g, '&quot;');
            return `${item.indent}<input class="blank-input" data-idx="${idx}" data-expected="${safeExp}" style="width:${w}ch" spellcheck="false" autocomplete="off" autocorrect="off">`;
        }
        return syntaxHighlight(item.content);
    }).join('\n');
}

// ── STATE ────────────────────────────────────────────────────────────────────
let allCards = [...flashcards];
let filteredCards = [...flashcards];
let currentIndex = 0;
let practiceLevel = 1;
let masteredSet = new Set();

// ── DOM REFS ─────────────────────────────────────────────────────────────────
const flashcard       = document.getElementById('flashcard');
const prevBtn         = document.getElementById('prev-btn');
const nextBtn         = document.getElementById('next-btn');
const difficultyBadge = document.getElementById('difficulty-badge');
const topicBadge      = document.getElementById('topic-badge');
const weekLabel       = document.getElementById('week-label');
const problemTitle    = document.getElementById('problem-title');
const problemDesc     = document.getElementById('problem-desc');
const backProblemTitle= document.getElementById('back-problem-title');
const complexityBadge = document.getElementById('complexity-badge');
const solutionExpl    = document.getElementById('solution-explanation');
const solutionCode    = document.getElementById('solution-code');
const codeDisplay     = document.getElementById('code-display');
const practiceArea    = document.getElementById('practice-area');
const practiceInput   = document.getElementById('practice-input');
const checkFeedback   = document.getElementById('check-feedback');
const currentIndexEl  = document.getElementById('current-index');
const totalCardsEl    = document.getElementById('total-cards');
const masteredCountEl = document.getElementById('mastered-count');
const blanksControls  = document.getElementById('blanks-controls');
const blanksFeedback  = document.getElementById('blanks-feedback');
const weekFilter      = document.getElementById('week-filter');
const levelPills      = document.querySelectorAll('.level-pill');

// Week display map
const WEEK_LABELS = {
    'A1':'Week A1 — Arrays & Hashmaps I',
    'A2':'Week A2 — Arrays & Hashmaps II',
    'SW':'Sliding Window / Two Pointers',
    'B': 'Week B — Recursion',
    'C': 'Week C — Linked Lists',
    'D': 'Week D — Stacks & Queues',
    'EF':'Week E/F — Trees',
    'G': 'Week G — Graphs',
    'H': 'Week H — 1D DP',
    'I': 'Week I — 2D DP',
    'JK':'Week J/K — Backtracking',
    'LM':'Week L/M — Sorting & Searching',
};

// ── RENDER ───────────────────────────────────────────────────────────────────
function init() {
    filteredCards = [...allCards];
    totalCardsEl.textContent = filteredCards.length;
    updateCard();
}

function updateCard() {
    const card = filteredCards[currentIndex];
    if (!card) return;

    // Reset flip
    if (flashcard.classList.contains('flipped')) {
        flashcard.classList.remove('flipped');
        setTimeout(() => populateCard(card), 320);
    } else {
        populateCard(card);
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === filteredCards.length - 1;
    prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
    nextBtn.style.opacity = currentIndex === filteredCards.length - 1 ? '0.3' : '1';

    practiceLevel = 1;
    setActivePill(1);
    checkFeedback.innerHTML = '';
    practiceInput.value = '';
}

function populateCard(card) {
    // Front
    difficultyBadge.textContent = card.difficulty;
    difficultyBadge.className = `difficulty ${card.difficulty}`;
    topicBadge.textContent = card.topic;
    weekLabel.textContent = WEEK_LABELS[card.week] || card.week;
    problemTitle.textContent = card.title;
    problemDesc.innerHTML = card.description;
    // Back
    backProblemTitle.textContent = card.title;
    complexityBadge.textContent = card.complexity;
    solutionExpl.innerHTML = card.explanation;
    renderCodeLevel(card, 1);
    currentIndexEl.textContent = currentIndex + 1;
    totalCardsEl.textContent = filteredCards.length;
}

function renderCodeLevel(card, level) {
    checkFeedback.innerHTML = '';
    blanksFeedback.textContent = '';

    if (level === 4) {
        codeDisplay.style.display = 'none';
        practiceArea.classList.add('visible');
        blanksControls.classList.remove('visible');
        practiceInput.placeholder = '# Type your full solution here...\n# Tip: focus on structure first!';
        practiceInput.focus();
    } else if (level === 2 || level === 3) {
        codeDisplay.style.display = '';
        practiceArea.classList.remove('visible');
        blanksControls.classList.add('visible');
        const levelData = buildLevelData(card.rawCode, level);
        solutionCode.innerHTML = renderMixedCode(levelData);
        // Store expected answers on the container for reveal
        codeDisplay.dataset.rawCode = card.rawCode;
        // Focus first blank if any
        const first = codeDisplay.querySelector('.blank-input');
        if (first) first.focus();
    } else {
        // Level 1 — full syntax-highlighted code
        codeDisplay.style.display = '';
        practiceArea.classList.remove('visible');
        blanksControls.classList.remove('visible');
        solutionCode.innerHTML = syntaxHighlight(card.rawCode);
    }
}

function setActivePill(level) {
    levelPills.forEach(p => p.classList.toggle('active', Number(p.dataset.level) === level));
}

// ── LEVEL PILLS ──────────────────────────────────────────────────────────────
levelPills.forEach(pill => {
    pill.addEventListener('click', e => {
        e.stopPropagation();
        const level = Number(pill.dataset.level);
        practiceLevel = level;
        setActivePill(level);
        renderCodeLevel(filteredCards[currentIndex], level);
    });
});

// ── CHECK ANSWER ─────────────────────────────────────────────────────────────
document.getElementById('check-btn').addEventListener('click', e => {
    e.stopPropagation();
    const card = filteredCards[currentIndex];
    const normalize = s => s.split('\n').map(l => l.trim()).filter(l => l !== '');
    const expected = normalize(card.rawCode);
    const actual   = normalize(practiceInput.value);
    let correct = 0;
    const maxLen = Math.max(expected.length, actual.length);
    let html = '';
    for (let i = 0; i < maxLen; i++) {
        const exp = expected[i] || '';
        const act = actual[i]  || '';
        if (act === exp) {
            correct++;
            html += `<div class="feedback-line feedback-correct">✓ ${esc(act || '(blank)')}</div>`;
        } else {
            html += `<div class="feedback-line feedback-wrong">✗ got: ${esc(act || '(missing)')} | expected: ${esc(exp)}</div>`;
        }
    }
    const pct = Math.round((correct / expected.length) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 70 ? '💪' : '📖';
    checkFeedback.innerHTML =
        `<div class="feedback-summary">${emoji} ${correct}/${expected.length} lines correct (${pct}%)</div>` + html;
    if (pct === 100) {
        masteredSet.add(`${card.week}-${card.title}`);
        masteredCountEl.textContent = masteredSet.size;
    }
});

// ── PEEK ─────────────────────────────────────────────────────────────────────
document.getElementById('peek-btn').addEventListener('click', e => {
    e.stopPropagation();
    const card = filteredCards[currentIndex];
    codeDisplay.style.display = '';
    practiceArea.classList.remove('visible');
    solutionCode.innerHTML = syntaxHighlight(card.rawCode);
    // Return to level 4 after 3s
    setTimeout(() => {
        if (practiceLevel === 4) {
            codeDisplay.style.display = 'none';
            practiceArea.classList.add('visible');
        }
    }, 3000);
});

// ── CLEAR ─────────────────────────────────────────────────────────────────────
document.getElementById('clear-btn').addEventListener('click', e => {
    e.stopPropagation();
    practiceInput.value = '';
    checkFeedback.innerHTML = '';
    practiceInput.focus();
});

// ── STOP INPUT EVENTS FROM FLIPPING CARD ────────────────────────────────────
codeDisplay.addEventListener('click', e => {
    if (e.target.classList.contains('blank-input')) e.stopPropagation();
});
codeDisplay.addEventListener('keydown', e => {
    if (e.target.classList.contains('blank-input')) {
        e.stopPropagation();
        // Tab: jump to next/prev blank
        if (e.key === 'Tab') {
            e.preventDefault();
            const inputs = [...codeDisplay.querySelectorAll('.blank-input')];
            const idx = inputs.indexOf(e.target);
            const next = e.shiftKey ? inputs[idx - 1] : inputs[idx + 1];
            if (next) next.focus();
        }
        // Enter: jump to next blank
        if (e.key === 'Enter') {
            e.preventDefault();
            const inputs = [...codeDisplay.querySelectorAll('.blank-input')];
            const next = inputs[inputs.indexOf(e.target) + 1];
            if (next) next.focus();
        }
    }
});

// ── CHECK BLANKS (levels 2–3) ────────────────────────────────────────────────
document.getElementById('check-blanks-btn').addEventListener('click', e => {
    e.stopPropagation();
    const inputs = [...codeDisplay.querySelectorAll('.blank-input')];
    if (!inputs.length) return;
    let correct = 0;
    inputs.forEach(input => {
        const expected = input.dataset.expected.trim();
        const actual = input.value.trim();
        input.classList.remove('blank-correct', 'blank-wrong');
        if (actual === expected) {
            input.classList.add('blank-correct');
            correct++;
        } else {
            input.classList.add('blank-wrong');
        }
    });
    const pct = Math.round((correct / inputs.length) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 70 ? '💪' : '📖';
    blanksFeedback.textContent = `${emoji} ${correct}/${inputs.length} correct`;
    blanksFeedback.style.color = pct === 100 ? '#10b981' : pct >= 70 ? '#fbbf24' : '#ef4444';
    if (pct === 100) {
        const card = filteredCards[currentIndex];
        masteredSet.add(`${card.week}-${card.title}`);
        masteredCountEl.textContent = masteredSet.size;
    }
});

// ── REVEAL BLANKS ─────────────────────────────────────────────────────────────
document.getElementById('reveal-blanks-btn').addEventListener('click', e => {
    e.stopPropagation();
    const inputs = [...codeDisplay.querySelectorAll('.blank-input')];
    inputs.forEach(input => {
        input.value = input.dataset.expected;
        input.classList.remove('blank-wrong');
        input.classList.add('blank-correct');
    });
    blanksFeedback.textContent = '👁 Revealed!';
    blanksFeedback.style.color = 'var(--text-muted)';
});

// ── FLIP ─────────────────────────────────────────────────────────────────────
flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

// ── NAVIGATION ───────────────────────────────────────────────────────────────
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) { currentIndex--; updateCard(); }
});

nextBtn.addEventListener('click', () => {
    if (currentIndex < filteredCards.length - 1) { currentIndex++; updateCard(); }
});

// ── GOT IT / FLAG ─────────────────────────────────────────────────────────────
document.getElementById('got-it-btn').addEventListener('click', e => {
    e.stopPropagation();
    const btn = e.currentTarget;
    const card = filteredCards[currentIndex];
    masteredSet.add(`${card.week}-${card.title}`);
    masteredCountEl.textContent = masteredSet.size;
    btn.textContent = 'Awesome! 🎉';
    btn.style.background = 'var(--success)';
    setTimeout(() => {
        btn.textContent = 'Got It! ✓';
        btn.style.background = '';
        if (currentIndex < filteredCards.length - 1) { currentIndex++; updateCard(); }
        else btn.textContent = 'All Done! 🏆';
    }, 900);
});

document.getElementById('need-review-btn').addEventListener('click', e => {
    e.stopPropagation();
    const btn = e.currentTarget;
    btn.textContent = '🚩 Flagged!';
    btn.style.borderColor = 'var(--warning)';
    btn.style.color = 'var(--warning)';
    setTimeout(() => {
        btn.textContent = '🚩 Flag for Review';
        btn.style.borderColor = '';
        btn.style.color = '';
        if (currentIndex < filteredCards.length - 1) { currentIndex++; updateCard(); }
    }, 800);
});

// ── WEEK FILTER ───────────────────────────────────────────────────────────────
weekFilter.addEventListener('change', () => {
    const val = weekFilter.value;
    filteredCards = val === 'all' ? [...allCards] : allCards.filter(c => c.week === val);
    currentIndex = 0;
    updateCard();
});

// ── KEYBOARD ─────────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
    // Don't intercept when typing in textarea
    if (document.activeElement === practiceInput) return;
    if (e.key === 'ArrowRight') {
        if (currentIndex < filteredCards.length - 1) { currentIndex++; updateCard(); }
    } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) { currentIndex--; updateCard(); }
    } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        flashcard.classList.toggle('flipped');
    } else if (e.key >= '1' && e.key <= '4') {
        const level = Number(e.key);
        practiceLevel = level;
        setActivePill(level);
        renderCodeLevel(filteredCards[currentIndex], level);
    }
});

// ── START ─────────────────────────────────────────────────────────────────────
init();
