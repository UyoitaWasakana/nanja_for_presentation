// 【WHO'S STORY】36種類のフルデッキ・カードデータ設定
const cardData = [
    // アリータ (demotest_02: 2-01〜2-06)
    { img: 'demotest_02/2-01.jpg', author: 'アリータ', authorIdx: 0 },
    { img: 'demotest_02/2-02.jpg', author: 'アリータ', authorIdx: 0 },
    { img: 'demotest_02/2-03.jpg', author: 'アリータ', authorIdx: 0 },
    { img: 'demotest_02/2-04.jpg', author: 'アリータ', authorIdx: 0 },
    { img: 'demotest_02/2-05.jpg', author: 'アリータ', authorIdx: 0 },
    { img: 'demotest_02/2-06.jpg', author: 'アリータ', authorIdx: 0 },
    
    // マオ (demotest_03: 3-01〜3-06)
    { img: 'demotest_03/3-01.jpg', author: 'マオ', authorIdx: 1 },
    { img: 'demotest_03/3-02.jpg', author: 'マオ', authorIdx: 1 },
    { img: 'demotest_03/3-03.jpg', author: 'マオ', authorIdx: 1 },
    { img: 'demotest_03/3-04.jpg', author: 'マオ', authorIdx: 1 },
    { img: 'demotest_03/3-05.jpg', author: 'マオ', authorIdx: 1 },
    { img: 'demotest_03/3-06.jpg', author: 'マオ', authorIdx: 1 },

    // たいちゃん (demotest_05: 5-01〜5-06)
    { img: 'demotest_05/5-01.jpg', author: 'たいちゃん', authorIdx: 2 },
    { img: 'demotest_05/5-02.jpg', author: 'たいちゃん', authorIdx: 2 },
    { img: 'demotest_05/5-03.jpg', author: 'たいちゃん', authorIdx: 2 },
    { img: 'demotest_05/5-04.jpg', author: 'たいちゃん', authorIdx: 2 },
    { img: 'demotest_05/5-05.jpg', author: 'たいちゃん', authorIdx: 2 },
    { img: 'demotest_05/5-06.jpg', author: 'たいちゃん', authorIdx: 2 },

    // ナナ (demotest: 1-01〜1-06)
    { img: 'demotest/1-01.jpg', author: 'ナナ', authorIdx: 3 },
    { img: 'demotest/1-02.jpg', author: 'ナナ', authorIdx: 3 },
    { img: 'demotest/1-03.jpg', author: 'ナナ', authorIdx: 3 },
    { img: 'demotest/1-04.jpg', author: 'ナナ', authorIdx: 3 },
    { img: 'demotest/1-05.jpg', author: 'ナナ', authorIdx: 3 },
    { img: 'demotest/1-06.jpg', author: 'ナナ', authorIdx: 3 },

    // セグ (demotest_04: 4-01〜4-06)
    { img: 'demotest_04/4-01.jpg', author: 'セグ', authorIdx: 4 },
    { img: 'demotest_04/4-02.jpg', author: 'セグ', authorIdx: 4 },
    { img: 'demotest_04/4-03.jpg', author: 'セグ', authorIdx: 4 },
    { img: 'demotest_04/4-04.jpg', author: 'セグ', authorIdx: 4 },
    { img: 'demotest_04/4-05.jpg', author: 'セグ', authorIdx: 4 },
    { img: 'demotest_04/4-06.jpg', author: 'セグ', authorIdx: 4 },

    // ヨウ (demotest_06: 6-01〜6-06)
    { img: 'demotest_06/6-01.jpg', author: 'ヨウ', authorIdx: 5 },
    { img: 'demotest_06/6-02.jpg', author: 'ヨウ', authorIdx: 5 },
    { img: 'demotest_06/6-03.jpg', author: 'ヨウ', authorIdx: 5 },
    { img: 'demotest_06/6-04.jpg', author: 'ヨウ', authorIdx: 5 },
    { img: 'demotest_06/6-05.jpg', author: 'ヨウ', authorIdx: 5 },
    { img: 'demotest_06/6-06.jpg', author: 'ヨウ', authorIdx: 5 }
];

const playerNames = ["アリータ", "マオ", "たいちゃん", "ナナ", "セグ", "ヨウ"];
let deck = [];
let scores = [0, 0, 0, 0, 0, 0];
let currentCardData = null;
let gameState = 0; 
let selectedWinnerIndices = [];

const fanfareSound = new Audio('sounds/fanfare.mp3');

function initGame() {
    deck = [];
    // 36種類のカードを2枚ずつ山札に入れ、合計72枚のデッキにする
    cardData.forEach(data => { 
        for (let i = 0; i < 1; i++) deck.push({...data}); 
    });
    deck.sort(() => Math.random() - 0.5);
    scores = [0, 0, 0, 0, 0, 0];
    gameState = 0;
    updateScoreDisplay();
}

// 視覚演出：スコア加点
function showScoreEffect(playerIdx, points) {
    const playerBox = document.getElementById('p' + playerIdx);
    if (!playerBox) return;
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.innerText = `+${points}`;
    playerBox.appendChild(popup);
    playerBox.classList.add('getting-score');
    setTimeout(() => playerBox.classList.remove('getting-score'), 500);
    setTimeout(() => popup.remove(), 1200);
}

// 勝利判定
function checkWin() {
    updateScoreDisplay();
    scores.forEach((score, idx) => {
        if (score >= 10 && gameState !== -1) {
            gameState = -1;
            document.getElementById('winner-text').innerText = `✨ ${playerNames[idx]} の勝利！ ✨`;
            document.getElementById('win-modal').style.display = 'flex';
            fanfareSound.play().catch(e => console.log("Sound error"));
            shootConfetti();
        }
    });
}

// 紙吹雪演出
function shootConfetti() {
    const duration = 4 * 1000;
    const end = Date.now() + duration;
    (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#f1c40f', '#e74c3c', '#3498db'] });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#f1c40f', '#e74c3c', '#3498db'] });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}

// クリックイベント
document.addEventListener('click', (e) => {
    if (gameState === -1) return;
    if (e.target.closest('.player-box') || e.target.closest('.modal-content') || e.target.closest('.winner-btn') || e.target.closest('#reset-btn') || e.target.closest('#help-btn')) return;
    
    if (gameState === 0) {
        if (deck.length === 0) return alert("デッキが空になりました。");
        currentCardData = deck.pop();
        showCard(currentCardData);
        gameState = 1;
    } else if (gameState === 1) {
        const card = document.getElementById('active-card');
        if (card) card.classList.add('is-flipped');
        gameState = 2;
    } else if (gameState === 2) {
        document.getElementById('modal-overlay').style.display = 'flex';
        document.getElementById('step1-modal').classList.remove('hidden');
        document.getElementById('step2-modal').classList.add('hidden');
    }
});

function handleBluffResult(isSuccess) {
    if (isSuccess) {
        const pIdx = currentCardData.authorIdx;
        scores[pIdx] += 2;
        showScoreEffect(pIdx, 2);
        checkWin();
        closeModal();
    }
}

function showWinnerSelection() {
    document.getElementById('step1-modal').classList.add('hidden');
    document.getElementById('step2-modal').classList.remove('hidden');
    const list = document.getElementById('winner-list');
    list.innerHTML = '';
    selectedWinnerIndices = [];
    playerNames.forEach((name, idx) => {
        if (idx === currentCardData.authorIdx) return;
        const btn = document.createElement('button');
        btn.className = 'winner-btn';
        btn.innerText = name;
        btn.onclick = () => {
            btn.classList.toggle('selected');
            const pos = selectedWinnerIndices.indexOf(idx);
            if (pos > -1) selectedWinnerIndices.splice(pos, 1);
            else selectedWinnerIndices.push(idx);
        };
        list.appendChild(btn);
    });
}

function submitWinners() {
    selectedWinnerIndices.forEach(idx => {
        scores[idx] += 1;
        showScoreEffect(idx, 1);
    });
    if (selectedWinnerIndices.length === 1) {
        const pIdx = currentCardData.authorIdx;
        scores[pIdx] += 1;
        setTimeout(() => showScoreEffect(pIdx, 1), 400);
    }
    checkWin();
    closeModal();
}

function showCard(data) {
    const area = document.getElementById('new-card-area');
    area.innerHTML = '<span class="label">Now open</span>';
    const card = document.createElement('div');
    card.className = 'card-front';
    card.id = 'active-card';
    card.style.backgroundImage = `url('${data.img}')`;
    const name = document.createElement('div');
    name.className = 'author-name';
    name.innerText = data.author;
    card.appendChild(name);
    area.appendChild(card);
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
    document.getElementById('new-card-area').innerHTML = '<span class="label">Now open</span>';
    gameState = 0;
}

function updateScoreDisplay() {
    scores.forEach((s, i) => { 
        const el = document.getElementById('s' + i);
        if (el) el.innerText = s; 
    });
}

function closeHelp() { document.getElementById('help-modal').style.display = 'none'; }
document.getElementById('help-btn').onclick = () => document.getElementById('help-modal').style.display = 'flex';

initGame();