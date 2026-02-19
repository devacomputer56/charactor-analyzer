const questions = [
    { text: "パーティーなどの社交的な場に行くと元気が出る。", trait: "extraversion", weight: 1 },
    { text: "一人で静かに過ごす時間は、自分にとって大切だ。", trait: "extraversion", weight: -1 },
    { text: "新しい人と出会うことに抵抗がない。", trait: "extraversion", weight: 1 },
    { text: "グループの中では聞き役に回ることが多い。", trait: "extraversion", weight: -1 },
    { text: "中心人物になって注目を浴びるのが好きだ。", trait: "extraversion", weight: 1 },

    { text: "現実的な事実や詳細に注目する方だ。", trait: "sensing", weight: 1 },
    { text: "将来の可能性や新しいアイデアを考えるのが好きだ。", trait: "sensing", weight: -1 },
    { text: "具体的な例がある方が理解しやすい。", trait: "sensing", weight: 1 },
    { text: "物事の裏にある意味や関連性を探るのが好きだ。", trait: "sensing", weight: -1 },
    { text: "想像力豊かで、空想にふけることがある。", trait: "sensing", weight: -1 },

    { text: "決断を下すときは、論理的な一貫性を重視する。", trait: "thinking", weight: 1 },
    { text: "他人の感情に配慮して決断することが多い。", trait: "thinking", weight: -1 },
    { text: "客観的な真実を追求することが大切だと思う。", trait: "thinking", weight: 1 },
    { text: "他人の悩みを聞くと、自分のことのように感じる。", trait: "thinking", weight: -1 },
    { text: "冷静で合理的な人間だと言われることが多い。", trait: "thinking", weight: 1 },

    { text: "予定はあらかじめしっかりと立てておきたい。", trait: "judging", weight: 1 },
    { text: "その場の状況に合わせて柔軟に対応するのが好きだ。", trait: "judging", weight: -1 },
    { text: "仕事や課題は早めに終わらせる方だ。", trait: "judging", weight: 1 },
    { text: "決まったルーチンを守るよりも、新しい刺激を求める。", trait: "judging", weight: -1 },
    { text: "整理整頓されている状態を好む。", trait: "judging", weight: 1 }
];

const personalityTypes = {
    "INTJ": {
        name: "建築家",
        description: "想像力が豊かで、戦略的な思考の持ち主です。あらゆる物事に対して計画を立てることを好みます。"
    },
    "INTP": {
        name: "論理学者",
        description: "貪欲な知識欲を持つ革新的な発明家です。論理的な分析や理論的な追求に没頭します。"
    },
    "ENTJ": {
        name: "指揮官",
        description: "大胆で想像力豊かなリーダーです。常に道を見つけ出し、効率的な解決策を構築します。"
    },
    "ENTP": {
        name: "討論者",
        description: "賢くて好奇心旺盛な思考家です。知的な挑戦を恐れず、既存の概念に疑問を投げかけます。"
    },
    "INFJ": {
        name: "提唱者",
        description: "静かで神秘的ですが、人々を非常に勇気づける理想主義者です。自分の信念を持って行動します。"
    },
    "INFP": {
        name: "仲介者",
        description: "詩人肌で親切な利他的な人です。良い物事のためなら、いつでも手を差し伸べようとします。"
    },
    "ENFJ": {
        name: "主人公",
        description: "カリスマ性があり、人々を励ますリーダーです。聴衆を魅了し、より良い社会を目指します。"
    },
    "ENFP": {
        name: "広報運動家",
        description: "情熱的で独創力があり、かつ社交的な自由人です。常に微笑みの種を見つけ出すことができます。"
    },
    "ISTJ": {
        name: "管理者",
        description: "実用的で事実に基づいた思考を持つ、非常に信頼できる人です。伝統や秩序を重んじます。"
    },
    "ISFJ": {
        name: "擁護者",
        description: "非常に献身的で心の温かい擁護者です。大切な人を守る準備が常にできています。"
    },
    "ESTJ": {
        name: "幹部",
        description: "優れた管理者で、物事や人々を管理する能力に長けています。秩序と正義を大切にします。"
    },
    "ESFJ": {
        name: "領事官",
        description: "非常に思いやりがあり、社交的で人気があります。常に周囲を助けることに熱心です。"
    },
    "ISTP": {
        name: "巨匠",
        description: "大胆で実践的な思考を持つ探検家です。あらゆる道具を使いこなし、仕組みを理解するのが得意です。"
    },
    "ISFP": {
        name: "冒険家",
        description: "柔軟で魅力的な芸術家です。常に新しいことを経験しようとし、今この瞬間を大切にします。"
    },
    "ESTP": {
        name: "起業家",
        description: "賢く、エネルギッシュで、非常に鋭い知覚を持つ人です。危険を恐れず、すぐに行動に移します。"
    },
    "ESFP": {
        name: "エンターテイナー",
        description: "自発的でエネルギッシュ、熱心なエンターテイナーです。周りの人を退屈させることがありません。"
    }
};

let currentQuestionIndex = 0;
let scores = {
    extraversion: 0,
    sensing: 0,
    thinking: 0,
    judging: 0
};

// DOM Elements - selected globally when in browser environment
let elements = {};
if (typeof document !== 'undefined') {
    elements = {
        startScreen: document.getElementById('start-screen'),
        quizScreen: document.getElementById('quiz-screen'),
        resultScreen: document.getElementById('result-screen'),
        startBtn: document.getElementById('start-btn'),
        restartBtn: document.getElementById('restart-btn'),
        questionText: document.getElementById('question-text'),
        questionNumber: document.getElementById('question-number'),
        progressBar: document.getElementById('progress-bar'),
        optionBtns: document.querySelectorAll('.option-btn'),
        resultType: document.getElementById('result-type'),
        resultCode: document.getElementById('result-code'),
        resultDescription: document.getElementById('result-description')
    };

    elements.startBtn.addEventListener('click', startQuiz);
    elements.restartBtn.addEventListener('click', restartQuiz);

    elements.optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const score = parseInt(btn.getAttribute('data-score'));
            handleAnswer(score);
        });
    });
}

function startQuiz() {
    currentQuestionIndex = 0;
    scores = {
        extraversion: 0,
        sensing: 0,
        thinking: 0,
        judging: 0
    };
    showScreen('quiz-screen');
    showQuestion();
}

function restartQuiz() {
    startQuiz();
}

function showScreen(screenId) {
    if (typeof document === 'undefined') return;

    [elements.startScreen, elements.quizScreen, elements.resultScreen].forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

function showQuestion() {
    if (typeof document === 'undefined') return;

    const question = questions[currentQuestionIndex];
    elements.questionText.textContent = question.text;
    elements.questionNumber.textContent = `質問 ${currentQuestionIndex + 1} / ${questions.length}`;
    elements.progressBar.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;
}

function handleAnswer(score) {
    const question = questions[currentQuestionIndex];
    scores[question.trait] += score * question.weight;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function calculateType() {
    let type = "";
    type += scores.extraversion > 0 ? "E" : "I";
    type += scores.sensing > 0 ? "S" : "N";
    type += scores.thinking > 0 ? "T" : "F";
    type += scores.judging > 0 ? "J" : "P";
    return type;
}

function showResult() {
    const typeCode = calculateType();
    const typeInfo = personalityTypes[typeCode];

    if (typeof document !== 'undefined') {
        elements.resultType.textContent = typeInfo.name;
        elements.resultCode.textContent = typeCode;
        elements.resultDescription.textContent = typeInfo.description;
    }

    showScreen('result-screen');
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateType, scores, personalityTypes };
}
