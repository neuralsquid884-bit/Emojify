// 🌟 Comprehensive Emoji Dictionary
const DEFAULT_DICT = {
    "hello": "👋", "hi": "👋", "hey": "🤙", "greetings": "👋", "welcome": "👋",
    "good morning": "🌅", "morning": "🌅", "good afternoon": "☀️", "afternoon": "☀️",
    "good evening": "🌆", "evening": "🌆", "good night": "🌙", "night": "🌃",
    "love": "❤️", "like": "👍", "cool": "😎", "awesome": "🔥", "great": "🌟",
    "happy": "😊", "glad": "😊", "excited": "🤩", "amazing": "✨", "wonderful": "💖",
    "fantastic": "🌈", "excellent": "💯", "perfect": "👌", "best": "🏆", "beautiful": "🌸",
    "smile": "😄", "laugh": "😂", "joy": "😁", "fun": "🎉", "party": "🎊",
    "sad": "😢", "cry": "😭", "upset": "😔", "angry": "😡", "mad": "😤",
    "hate": "💔", "bad": "👎", "terrible": "😖", "awful": "😫", "worst": "💀",
    "stupid": "🤦", "dumb": "😑", "boring": "😴", "tired": "😮‍💨", "sick": "🤒",
    "friend": "👥", "friends": "👥", "family": "👨‍👩‍👧‍👦", "mom": "👩", "dad": "👨",
    "go": "🚶", "come": "🏃", "run": "🏃", "walk": "🚶", "drive": "🚗",
    "eat": "🍽️", "drink": "🥤", "sleep": "😴", "work": "💼", "play": "🎮",
    "read": "📚", "write": "✍️", "talk": "💬", "speak": "🗣️", "listen": "👂",
    "phone": "📱", "computer": "💻", "laptop": "💻", "camera": "📷",
    "book": "📚", "money": "💵", "cash": "💰", "gift": "🎁", "food": "🍕",
    "water": "💧", "coffee": "☕", "tea": "🍵", "car": "🚗", "bike": "🚲",
    "house": "🏠", "home": "🏡", "school": "🏫", "hospital": "🏥",
    "sun": "☀️", "moon": "🌙", "star": "⭐", "stars": "✨", "rain": "🌧️",
    "snow": "❄️", "cloud": "☁️", "fire": "🔥", "ocean": "🌊", "beach": "🏖️",
    "dog": "🐶", "cat": "🐱", "bird": "🐦", "fish": "🐟",
    "time": "⏰", "clock": "🕐", "today": "📅", "tomorrow": "📆",
    "yes": "✅", "no": "❌", "maybe": "🤔", "ok": "👌", "okay": "👌",
    "please": "🙏", "thank": "🙏", "thanks": "🙏", "sorry": "😔",
    "help": "🆘", "win": "🏆", "success": "✨", "fail": "💥",
    "what": "🤔", "where": "📍", "when": "⏰", "why": "❓", "who": "👤",
    "here": "📍", "there": "👉", "city": "🏙️", "country": "🏞️",
    "red": "🔴", "blue": "🔵", "green": "🟢", "yellow": "🟡",
    "internet": "🌐", "email": "📧", "message": "💬", "call": "📞",
    "new": "🆕", "old": "🕰️", "hot": "🔥", "cold": "❄️",
    "fast": "⚡", "slow": "🐌", "easy": "😊", "hard": "😓",
    "fuck": "🤬", "shit": "💩", "bitch": "😤", "damn": "😤",
    "coding": "💻", "code": "💻", "program": "👨‍", "pizza": "",
    "this is": "👉", "very": "💯", "so": "💯", "really": "💯"
};

// 🤖 AI Context-Aware Emoji Mapping
const AI_CATEGORIES = {
    positive: {
        words: ["good", "great", "excellent", "amazing", "wonderful", "fantastic", "awesome", "super", "best", "happy", "joy", "love", "like", "beautiful", "nice", "sweet", "kind", "gentle", "calm", "peaceful", "brilliant", "outstanding"],
        emojis: ["😊", "🌟", "✨", "💖", "", "", "", "💫", "🥰", "😄"]
    },
    negative: {
        words: ["bad", "terrible", "awful", "horrible", "worst", "hate", "angry", "mad", "sad", "cry", "upset", "disappointed", "frustrated", "annoyed", "boring", "stupid", "dumb", "ugly", "evil", "wrong", "poor", "weak"],
        emojis: ["😢", "", "👎", "💔", "😤", "😖", "😫", "😞", "😠", "🙁"]
    },
    neutral: {
        words: ["what", "where", "when", "why", "who", "how", "which", "maybe", "perhaps", "possibly", "think", "know", "understand", "question", "answer", "idea", "thought", "mind", "brain", "new", "old", "here", "there"],        emojis: ["🤔", "😐", "🤷", "❓", "", "", "📍", "💡", "🧠", ""]
    },
    action: {
        words: ["go", "come", "run", "walk", "move", "jump", "fly", "swim", "drive", "ride", "travel", "visit", "leave", "arrive", "start", "stop", "begin", "end", "finish", "complete", "create", "make", "build"],
        emojis: ["🏃", "🚶", "🚗", "✈️", "🚀", "🏊", "", "🛹", "🛼", "⚡"]
    },
    object: {
        words: ["thing", "stuff", "item", "object", "tool", "device", "machine", "equipment", "material", "product", "system", "app", "software", "hardware"],
        emojis: ["📦", "", "", "🛠️", "⚙️", "🔧", "📲", "️", "️", "🖱️"]
    }
};

// State Management
let customDict = {};
let useAI = false;

// DOM Elements
const inputText = document.getElementById('input-text');
const convertBtn = document.getElementById('convert-btn');
const emojiOutput = document.getElementById('emoji-output');
const copyBtn = document.getElementById('copy-btn');
const themeToggle = document.getElementById('theme-toggle');
const dictWordInput = document.getElementById('dict-word');
const dictEmojiInput = document.getElementById('dict-emoji');
const addDictBtn = document.getElementById('add-dict-btn');
const dictList = document.getElementById('dict-list');
const resetDictBtn = document.getElementById('reset-dict-btn');
const aiToggle = document.getElementById('ai-toggle');
const toast = document.getElementById('toast');

//  Toast Notification System
function showToast(message, icon = '✅', duration = 3000) {
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span>${message}</span>
    `;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// 🌗 Theme Management
const savedTheme = localStorage.getItem('emojify-theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('emojify-theme', next);
    updateThemeIcon();
    showToast(`Switched to ${next} mode`, next === 'light' ? '☀️' : '🌙');
});

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '🌙' : '☀️';
}

// 📖 Dictionary Management
function loadDictionary() {
    const saved = localStorage.getItem('emojify-dict');
    customDict = saved ? JSON.parse(saved) : {};
    renderDictList();
}

function getMergedDict() {
    return { ...DEFAULT_DICT, ...customDict };
}

function renderDictList() {
    dictList.innerHTML = '';
    const merged = getMergedDict();
    
    const entries = Object.entries(merged).sort(([a], [b]) => {
        const aCustom = customDict.hasOwnProperty(a);
        const bCustom = customDict.hasOwnProperty(b);
        return bCustom - aCustom;
    }).slice(0, 50); // Limit to 50 items for performance

    entries.forEach(([word, emoji]) => {
        const li = document.createElement('li');
        li.className = 'dict-item';
        const isDefault = DEFAULT_DICT.hasOwnProperty(word);
        
        li.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span class="dict-word">${word}</span>
                <span class="dict-emoji">${emoji}</span>
                ${isDefault ? '<span class="dict-tag">default</span>' : ''}
            </div>
            ${!isDefault ? `<button class="remove-btn" data-word="${word}">🗑️</button>` : ''}
        `;
        dictList.appendChild(li);
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {        btn.addEventListener('click', (e) => {
            const word = e.target.dataset.word;
            delete customDict[word];
            saveDict();
            renderDictList();
            showToast('Entry deleted', '🗑️');
        });
    });
}

function saveDict() {
    localStorage.setItem('emojify-dict', JSON.stringify(customDict));
}

addDictBtn.addEventListener('click', () => {
    const word = dictWordInput.value.trim().toLowerCase();
    const emoji = dictEmojiInput.value.trim();
    
    if (!word || !emoji) {
        showToast('Please enter both word and emoji', '⚠️');
        return;
    }
    
    const isUpdate = customDict.hasOwnProperty(word) || DEFAULT_DICT.hasOwnProperty(word);
    customDict[word] = emoji;
    saveDict();
    dictWordInput.value = '';
    dictEmojiInput.value = '';
    renderDictList();
    
    showToast(isUpdate ? 'Entry updated!' : 'Entry added!', isUpdate ? '✏️' : '➕');
});

resetDictBtn.addEventListener('click', () => {
    if(confirm('Reset all custom mappings to defaults?')) {
        customDict = {};
        saveDict();
        renderDictList();
        showToast('Dictionary reset to defaults', '🔄');
    }
});

// 🤖 AI Context Analysis
function analyzeWordContext(word, fullText, position) {
    const lowerWord = word.toLowerCase();
    const lowerText = fullText.toLowerCase();
    
    // Check for profanity
    const profanity = ["fuck", "shit", "bitch", "damn", "hell", "ass", "bastard", "idiot", "stupid", "dumb"];
    if (profanity.some(p => lowerWord.includes(p))) {        const angryEmojis = ["😤", "🤬", "😡", "💢", "👿"];
        return angryEmojis[lowerWord.length % angryEmojis.length];
    }
    
    // Check each AI category
    for (const [category, data] of Object.entries(AI_CATEGORIES)) {
        if (data.words.some(w => lowerWord.includes(w) || w.includes(lowerWord))) {
            const index = lowerWord.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % data.emojis.length;
            return data.emojis[index];
        }
    }
    
    // Check surrounding context
    const words = lowerText.split(/\s+/);
    const prevWord = position > 0 ? words[position - 1] : '';
    const nextWord = position < words.length - 1 ? words[position + 1] : '';
    
    if (prevWord === 'very' || prevWord === 'so' || prevWord === 'really') {
        return "💯";
    }
    
    if (nextWord === 'very' || nextWord === 'so' || nextWord === 'really') {
        return "💯";
    }
    
    // Default fallback
    const defaultEmojis = ["📌", "📍", "🏷️", "📎", "🏷️", "📑", "🔖", "️"];
    const index = lowerWord.length % defaultEmojis.length;
    return defaultEmojis[index];
}

function getAIEmoji(word, fullText, position) {
    const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!cleanWord) return word;
    return analyzeWordContext(cleanWord, fullText, position);
}

// 🔤 Text-to-Emoji Conversion
convertBtn.addEventListener('click', convertText);
inputText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        convertText();
    }
});

function convertText() {
    const raw = inputText.value.trim();
    if (!raw) {
        emojiOutput.innerHTML = `            <div class="placeholder">
                <span class="placeholder-icon">🎯</span>
                <p>Type something to Emojify!</p>
            </div>
        `;
        copyBtn.disabled = true;
        showToast('Please enter some text first', '⚠️');
        return;
    }

    // Add loading state
    convertBtn.innerHTML = '<span class="loading"></span><span>Processing...</span>';
    convertBtn.disabled = true;

    setTimeout(() => {
        const merged = getMergedDict();
        const keys = Object.keys(merged).sort((a, b) => b.length - a.length);
        
        let result = raw;
        const escape = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        // First pass: Replace known dictionary words/phrases
        keys.forEach(key => {
            const escaped = escape(key);
            const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
            result = result.replace(regex, (match) => {
                return merged[match.toLowerCase()];
            });
        });
        
        // Second pass: If AI mode is on, replace remaining words
        if (useAI) {
            const words = result.split(' ');
            const processedWords = words.map((word, index) => {
                if (/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(word)) {
                    return word;
                }
                
                const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
                
                if (merged[cleanWord]) {
                    return word;
                }
                
                if (cleanWord.length === 0 || (cleanWord.length === 1 && !/[a-z]/i.test(cleanWord))) {
                    return word;
                }
                
                return getAIEmoji(cleanWord, result, index);
            });            
            result = processedWords.join(' ');
        }

        renderEmojis(result);
        copyBtn.disabled = false;
        
        // Reset button
        convertBtn.innerHTML = '<span class="btn-icon">✨</span><span>Emojify</span>';
        convertBtn.disabled = false;
        
        showToast('Text converted successfully!', '✨');
    }, 300); // Small delay for better UX
}

function renderEmojis(text) {
    emojiOutput.innerHTML = '';
    const parts = text.split(/(\s+)/);
    
    parts.forEach((part, index) => {
        if (part.trim() === '') {
            const space = document.createElement('span');
            space.textContent = ' ';
            emojiOutput.appendChild(space);
        } else {
            const span = document.createElement('span');
            span.className = 'emoji-token';
            span.textContent = part;
            span.style.animationDelay = `${index * 0.03}s`;
            emojiOutput.appendChild(span);
        }
    });
}

// 📋 Copy to Clipboard
copyBtn.addEventListener('click', () => {
    const text = emojiOutput.textContent;
    if (!text || text.includes('Your emojified text will appear here') || text.includes('Type something')) {
        showToast('Nothing to copy!', '⚠️');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!', '📋');
    }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');        document.body.removeChild(ta);
        showToast('Copied to clipboard!', '📋');
    });
});

// 🤖 AI Toggle
aiToggle.addEventListener('click', () => {
    useAI = !useAI;
    aiToggle.innerHTML = `
        <span class="btn-icon">🤖</span>
        <span>AI Mode: ${useAI ? 'ON' : 'OFF'}</span>
    `;
    aiToggle.classList.toggle('active', useAI);
    showToast(useAI ? 'AI Mode activated!' : 'AI Mode deactivated', useAI ? '🤖' : '🔌');
    
    if (inputText.value.trim()) {
        convertText();
    }
});

// Initialize
loadDictionary();
showToast('Welcome to Emojify! 🎉', '👋', 4000);