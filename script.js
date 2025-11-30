const questions = {
    start: {
        id: 'start',
        text: '舌の全体的な「色」はどれに近いですか？',
        options: [
            { text: '淡い（白っぽい）', next: 'q_pale' },
            { text: '赤い', next: 'q_red' },
            { text: '舌の両側だけが赤い', next: 'result_qi_stagnation' },
            { text: '暗い紫色', next: 'result_blood_stasis' },
            { text: '薄いピンク色（正常に近い）', next: 'q_normal' }
        ]
    },
    q_pale: {
        id: 'q_pale',
        text: '舌の「形」や「大きさ」はどうですか？',
        options: [
            { text: '歯の跡がある / 全体に大きい（ぼってり）', next: 'result_qi_deficiency' },
            { text: '小さめ / 薄い', next: 'result_blood_deficiency' }
        ]
    },
    q_red: {
        id: 'q_red',
        text: '「舌苔（ぜったい）」の状態はどうですか？',
        options: [
            { text: '苔がない / 表面に裂け目がある', next: 'result_yin_deficiency' },
            { text: '厚い黄色い苔がある', next: 'result_damp_heat' }
        ]
    },
    q_normal: {
        id: 'q_normal',
        text: '他に気になる特徴はありますか？',
        options: [
            { text: '歯の跡がある', next: 'result_qi_deficiency' },
            { text: '表面に深い裂け目がある', next: 'result_yin_deficiency' },
            { text: '厚くてベトベトした苔がある', next: 'q_coating_color' },
            { text: '舌裏に太い紫色の静脈がある', next: 'result_blood_stasis' },
            { text: '特にない（薄い白苔で潤いがある）', next: 'result_normal' }
        ]
    },
    q_coating_color: {
        id: 'q_coating_color',
        text: 'その苔の「色」は何色ですか？',
        options: [
            { text: '白い苔', next: 'result_damp_cold' },
            { text: '黄色い苔', next: 'result_damp_heat' }
        ]
    }
};

const results = {
    result_qi_deficiency: {
        title: '気虚（ききょ）タイプ',
        description: 'エネルギー（気）が不足している状態です。疲れやすく、風邪を引きやすい傾向があります。',
        advice: '無理な運動は避け、睡眠を十分にとりましょう。芋類、豆類、穀類など、胃腸に優しくエネルギーになるものを食べましょう。'
    },
    result_blood_deficiency: {
        title: '血虚（けっきょ）タイプ',
        description: '栄養（血）が不足している状態です。めまい、立ちくらみ、肌の乾燥などが起こりやすいです。',
        advice: '目を使いすぎないようにしましょう。レバー、ほうれん草、黒ごま、クコの実など、血を補う食材を積極的に摂りましょう。'
    },
    result_yin_deficiency: {
        title: '陰虚（いんきょ）タイプ',
        description: '体液（陰）が不足し、体に熱がこもっている状態です。のぼせ、口の渇き、寝汗などが特徴です。',
        advice: '辛いものや刺激物は控えましょう。梨、豆腐、豚肉、白菜など、体を潤す食材がおすすめです。'
    },
    result_damp_heat: {
        title: '痰湿（熱タイプ）',
        description: '体内に余分な水分と熱が溜まっている状態です。吹き出物、口の粘り、暑がりなどが特徴です。',
        advice: '脂っこい食事やアルコールは控えましょう。きゅうり、トマト、緑茶など、体の熱を冷まし水分代謝を良くするものを摂りましょう。'
    },
    result_damp_cold: {
        title: '痰湿（寒タイプ）',
        description: '体内に余分な水分が溜まり、冷えている状態です。体が重だるい、むくみ、冷えなどが特徴です。',
        advice: '生ものや冷たい飲み物は避けましょう。生姜、ネギ、玉ねぎなど、体を温めて水分を巡らせる食材がおすすめです。'
    },
    result_qi_stagnation: {
        title: '気滞（きたい）タイプ',
        description: '気の巡りが悪くなっている状態です。ストレスを感じやすく、イライラや情緒不安定になりがちです。',
        advice: 'リラックスする時間を持ちましょう。柑橘類、シソ、ミント、ジャスミン茶など、香りの良いものが気の巡りを良くします。'
    },
    result_blood_stasis: {
        title: '瘀血（おけつ）タイプ',
        description: '血の巡りが悪く、滞っている状態です。肩こり、頭痛、シミ、クマなどができやすいです。',
        advice: '適度な運動で血行を良くしましょう。玉ねぎ、ニラ、青魚、酢など、血液をサラサラにする食材を意識して摂りましょう。'
    },
    result_normal: {
        title: '正常（健康）タイプ',
        description: '気・血・水のバランスが整っている健康な状態です。素晴らしいですね！',
        advice: '現在の生活習慣を維持しましょう。季節の変わり目などは体調を崩しやすいので、無理は禁物です。'
    }
};

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const resultAdvice = document.getElementById('result-advice');

// State
let history = [];

// Event Listeners
startBtn.addEventListener('click', () => {
    startDiagnosis();
});

restartBtn.addEventListener('click', () => {
    switchScreen(resultScreen, startScreen);
    history = [];
});

backBtn.addEventListener('click', () => {
    if (history.length > 0) {
        const prevQuestionId = history.pop();
        renderQuestion(prevQuestionId);
        updateProgress();
    } else {
        switchScreen(questionScreen, startScreen);
    }
});

// Functions
function startDiagnosis() {
    history = [];
    switchScreen(startScreen, questionScreen);
    renderQuestion('start');
    updateProgress();
}

function switchScreen(from, to) {
    from.classList.remove('active');
    from.classList.add('hidden');
    setTimeout(() => {
        to.classList.remove('hidden');
        to.classList.add('active');
    }, 300); // Wait for fade out
}

function renderQuestion(questionId) {
    const question = questions[questionId];
    questionText.textContent = question.text;
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = () => handleAnswer(questionId, option.next);
        optionsContainer.appendChild(btn);
    });

    // Show/Hide back button
    if (questionId === 'start') {
        backBtn.classList.add('hidden');
    } else {
        backBtn.classList.remove('hidden');
    }
}

function handleAnswer(currentQuestionId, nextStep) {
    history.push(currentQuestionId);
    
    if (nextStep.startsWith('result')) {
        showResult(nextStep);
    } else {
        renderQuestion(nextStep);
    }
    updateProgress();
}

function showResult(resultId) {
    const result = results[resultId];
    resultTitle.textContent = result.title;
    resultDescription.textContent = result.description;
    resultAdvice.textContent = result.advice;
    
    switchScreen(questionScreen, resultScreen);
}

function updateProgress() {
    // Simple progress estimation based on depth
    const maxDepth = 3;
    const currentDepth = history.length;
    const percentage = ((currentDepth + 1) / maxDepth) * 100;
    progressBar.style.width = `${Math.min(percentage, 100)}%`;
}
