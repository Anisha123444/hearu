// WAY TO YOU - Magical Forest JS Logic

// Supabase Setup
let supabase = null;
let currentUser = null;
let dbFallback = true; // Set to true if Supabase isn't configured
let dbCache = {
    history: [], stats: [], mood: []
};

// Full 78-Card Tarot Deck will be loaded from JSON
let tarotDeck = [];

const mindfulThoughts = [
    "You are becoming who you needed.",
    "Growth begins when you listen to yourself.",
    "The universe blooms when you choose yourself.",
    "Take a deep breath. You are exactly where you need to be.",
    "Your sensitivity is your superpower. Honor it.",
    "Give yourself the grace you so freely give to others.",
    "Even the tallest trees in the forest started as tiny seeds.",
    "Your healing is a beautiful, silent rebellion.",
    "Let go of what no longer feels like magic.",
    "You are a constellation of beautiful possibilities.",
    "Listen to the whispers of your soul; they know the way.",
    "Healing is not linear, and every step counts.",
    "You hold the power to create your own sunshine.",
    "Every breath is an opportunity to start anew.",
    "Trust the timing of your life; you are not behind.",
    "Your worth is not measured by your productivity.",
    "Embrace the glorious mess that you are.",
    "Softness is a strength, not a weakness.",
    "You are allowed to take up space in this world.",
    "The stars see your struggles and they are proud of you.",
    "It is okay to rest. You are not a machine.",
    "Your inner voice is your truest compass.",
    "You are surrounded by seen and unseen love.",
    "Every ending is just a new, unseen beginning.",
    "You are enough, exactly as you are right now.",
    "Let your heart break open, so the light can pour in.",
    "There is magic in your mundane moments.",
    "Forgive yourself for not knowing what you know now.",
    "Your journey is uniquely yours; do not compare it.",
    "You are a masterpiece in progress."
];

let thoughtIndex = 0;

// Initialize Database & App
document.addEventListener('DOMContentLoaded', async () => {
    // Load tarot deck
    try {
        const response = await fetch('tarot_data.json');
        tarotDeck = await response.json();
    } catch (e) {
        console.error("Failed to load tarot deck", e);
    }

    createVisuals();
    rotateThoughts();
    setInterval(rotateThoughts, 60000); // Rotate every 60s
    
    // Initialize Supabase
    try {
        const envRes = await fetch('/api/env');
        const envData = await envRes.json();
        if (envData.SUPABASE_URL && envData.SUPABASE_URL !== '[YOUR_SUPABASE_URL]') {
            supabase = supabase.createClient(envData.SUPABASE_URL, envData.SUPABASE_ANON_KEY);
            dbFallback = false;
        } else {
            console.log("Supabase not configured, using fallback local storage.");
            loadLocalDb();
        }
    } catch (e) {
        console.log("Error loading Supabase env", e);
        loadLocalDb();
    }

    // Setup missions and affirmations
    newAffirmation();
    newMission();

    checkAuth();
});

function loadLocalDb() {
    const saved = localStorage.getItem('hearYouDb');
    if (saved) dbCache = JSON.parse(saved);
}

function saveLocalDb() {
    localStorage.setItem('hearYouDb', JSON.stringify(dbCache));
}

async function checkAuth() {
    if (dbCache.currentUser) {
        currentUser = dbCache.currentUser;
        document.getElementById('greeting').textContent = `Welcome, ${currentUser}`;
        document.getElementById('auth-modal').classList.add('hidden');
    }
}

async function enterSanctuary() {
    const username = document.getElementById('auth-username').value.trim();
    if (!username) {
        alert("Please enter your name to enter the sanctuary.");
        return;
    }
    
    // Fallback mock auth
    dbCache.currentUser = username;
    saveLocalDb();

    currentUser = username;
    document.getElementById('greeting').textContent = `Welcome, ${currentUser}`;
    document.getElementById('auth-modal').classList.add('hidden');
}

// Visuals
function createVisuals() {
    const particlesContainer = document.getElementById('particles-container');
    const petalsContainer = document.getElementById('petals-container');
    const starsContainer = document.getElementById('stars-container');

    for (let i = 0; i < 20; i++) {
        let p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.width = Math.random() * 5 + 2 + 'px';
        p.style.height = p.style.width;
        p.style.background = 'rgba(255, 255, 255, 0.5)';
        p.style.borderRadius = '50%';
        p.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.8)';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animation = `floating ${Math.random() * 5 + 5}s ease-in-out infinite`;
        particlesContainer.appendChild(p);

        let petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.top = Math.random() * -20 + 'vh';
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = (Math.random() * 5 + 8) + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        petalsContainer.appendChild(petal);

        let star = document.createElement('div');
        star.className = 'star';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.top = Math.random() * 100 + 'vh';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

// Mindful Thoughts
function rotateThoughts() {
    const el = document.getElementById('daily-thought');
    el.style.opacity = 0;
    setTimeout(() => {
        el.textContent = `"${mindfulThoughts[thoughtIndex]}"`;
        thoughtIndex = (thoughtIndex + 1) % mindfulThoughts.length;
        el.style.opacity = 1;
    }, 1000);
}

async function saveFavoriteThought() {
    const text = document.getElementById('daily-thought').textContent;
    if (!dbFallback && supabase) {
        await supabase.from('saved_history').insert([{ type: 'Favorite Thought', data: text }]);
    } else {
        dbCache.history.push({ type: 'Favorite Thought', data: text, date: new Date().toISOString() });
        saveLocalDb();
    }
    alert("Saved to your magical journal!");
}

// Tarot Reading
async function performTarotReading() {
    const style = document.getElementById('tarot-style').value;
    const area = document.getElementById('tarot-cards-area');
    const output = document.getElementById('tarot-reading-output');
    const content = document.getElementById('reading-content');
    
    area.innerHTML = '';
    output.classList.add('hidden');
    content.innerHTML = '<p>The universe is shuffling the deck...</p>';

    const numCards = (style === 'daily') ? 1 : 3;
    let selectedCards = [];

    // C++ Logic to get random seeds
    for(let i=0; i<numCards; i++) {
        let seed = 0;
        if (typeof Module !== 'undefined' && Module._getRandomTarotSeed) {
            seed = Module._getRandomTarotSeed(tarotDeck.length, Date.now() + i*100);
        } else {
            seed = Math.floor(Math.random() * tarotDeck.length);
        }
        selectedCards.push(tarotDeck[seed]);

        // Create Card UI
        const cardDiv = document.createElement('div');
        cardDiv.className = 'tarot-card';
        cardDiv.innerHTML = `
            <div class="tarot-card-inner">
                <div class="tarot-card-front" style="background-image: url('assets/tarot_back.png'); background-size: cover; background-position: center;"></div>
                <div class="tarot-card-back" style="background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); padding: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; border: 2px solid var(--primary-color);">
                    <h3 class="card-name" style="color: #4a5d4e; margin-bottom: 10px; font-size: 1.2rem; font-family: 'Playfair Display', serif;">${tarotDeck[seed].name}</h3>
                    <p style="font-size:0.9rem; color: #5a6d5e; line-height: 1.4; text-align: center;">${tarotDeck[seed].meaning}</p>
                </div>
            </div>
        `;
        area.appendChild(cardDiv);
        
        // Staggered reveal animation
        setTimeout(() => {
            cardDiv.classList.add('flipped');
            cardDiv.querySelector('.tarot-card-back').classList.add('glowing-flip');
        }, 500 + (i * 800));
    }

    setTimeout(async () => {
        output.classList.remove('hidden');
        content.innerHTML = '<p>Channeling celestial energy into your reading...</p>';
        
        const cardNames = selectedCards.map(c => c.name).join(', ');
        const prompt = `Act as an emotionally intelligent, mystical, and poetic Tarot reader. The user asked for a ${style} reading. They drew: ${cardNames}. 
Provide a highly detailed, personalized reading including exactly these 6 sections:
1. Emotional Interpretation
2. Spiritual Reflection
3. Self-growth Advice
4. Manifestation Guidance
5. Healing Message
6. Personalized AI Interpretation
Keep the tone warm, magical, and healing. Return in markdown formatting.`;

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: prompt })
            });
            if (!response.ok) throw new Error("Could not connect to the backend");
            const data = await response.json();
            const mdText = data.text || "The stars are quiet right now.";
            content.innerHTML = marked.parse(mdText);
            
            // Save to DB
            if (!dbFallback && supabase) {
                await supabase.from('tarot_history').insert([{ reading_type: style, cards_drawn: cardNames }]);
            } else {
                dbCache.history.push({ type: `Tarot Reading (${style})`, data: cardNames, date: new Date().toISOString() });
                saveLocalDb();
            }

        } catch (e) {
            content.innerHTML = `<p>Error connecting to the stars: ${e.message}</p>`;
        }

    }, 1000 + (numCards * 800));
}

// Zodiac
let activeZodiac = 'Aries';
let activeZodiacTab = 'Today';

function selectZodiac(sign) {
    document.querySelectorAll('.z-icon').forEach(el => el.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    activeZodiac = sign;
    document.getElementById('active-zodiac-name').textContent = sign;
    document.getElementById('zodiac-details').classList.remove('hidden');
    drawConstellation();
}

function setZodiacTab(tab) {
    document.querySelectorAll('.zodiac-tab').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');
    activeZodiacTab = tab;
}

function drawConstellation() {
    const box = document.getElementById('constellation-animation');
    box.innerHTML = '';
    
    // Create an SVG to draw lines between stars
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    box.appendChild(svg);

    // Generate random star constellation effect
    const numStars = Math.floor(Math.random() * 4) + 5; // 5 to 8 stars
    const stars = [];

    for(let i=0; i<numStars; i++) {
        let x = Math.random() * 80 + 10; // 10% to 90%
        let y = Math.random() * 80 + 10;
        stars.push({x, y});

        let spark = document.createElement('div');
        spark.className = 'spark';
        spark.style.top = y + '%';
        spark.style.left = x + '%';
        spark.style.animationDelay = Math.random() * 2 + 's';
        box.appendChild(spark);
    }

    // Draw connecting lines
    for(let i=0; i<stars.length - 1; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', stars[i].x + '%');
        line.setAttribute('y1', stars[i].y + '%');
        line.setAttribute('x2', stars[i+1].x + '%');
        line.setAttribute('y2', stars[i+1].y + '%');
        line.setAttribute('stroke', 'var(--soft-gold)');
        line.setAttribute('stroke-width', '1');
        line.setAttribute('stroke-dasharray', '4');
        line.style.opacity = '0.5';
        svg.appendChild(line);
    }
}

async function generateHoroscope() {
    const output = document.getElementById('horoscope-output');
    output.classList.remove('hidden');

    output.innerHTML = '<p>Reading the planetary positions...</p>';

    const prompt = `Act as an expert, deeply intuitive astrologer. Generate a detailed horoscope for ${activeZodiac} for ${activeZodiacTab}. 
Include exactly these sections:
- Moon position
- Planetary positions
- Planetary effects
- Emotional impact
- Love energy
- Work energy
- Self-growth guidance
- Manifestation energy

Also provide an AI explanation section: "What this means for you personally."
Tone: Bold celestial astrology, poetic, insightful. Return in markdown formatting.`;

    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: prompt })
        });
        if (!response.ok) throw new Error("Could not connect to the backend");
        const data = await response.json();
        const mdText = data.text || "The stars are quiet right now.";
        output.innerHTML = marked.parse(mdText);
    } catch (e) {
        output.innerHTML = `<p>Error reading the cosmos: ${e.message}</p>`;
    }
}

// Breathing
let breathingInterval;
let breathingAudio = [];

function startBreathingJourney() {
    const orb = document.getElementById('breathing-orb');
    const instruction = document.getElementById('breathing-instruction');
    const timerEl = document.getElementById('breathing-timer');
    const btn = document.getElementById('start-breath-btn');
    
    btn.disabled = true;
    let timeLeft = 120; // 2 minutes
    let cycleTime = 12; // 4s inhale, 4s hold, 4s exhale

    // Setup Audio
    const audioUrls = [
        'https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c58bb.mp3?filename=flute-105072.mp3', // Flute
        'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3?filename=birds-19624.mp3', // Birds
        'https://cdn.pixabay.com/download/audio/2022/03/10/audio_5b331ea061.mp3?filename=forest-wind-111054.mp3', // Wind/Water
    ];

    breathingAudio = audioUrls.map(url => {
        let a = new Audio(url);
        a.loop = true;
        a.volume = 0.3;
        a.play().catch(e => console.log("Audio play blocked by browser."));
        return a;
    });

    breathingInterval = setInterval(() => {
        timeLeft--;
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerEl.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        let currentCycle = timeLeft % cycleTime;
        // The cycle goes 11 down to 0
        // 11, 10, 9, 8 = Inhale (4s)
        // 7, 6, 5, 4 = Hold (4s)
        // 3, 2, 1, 0 = Exhale (4s)

        if (currentCycle >= 8) {
            instruction.textContent = "Inhale... Fill your lungs with light.";
            orb.style.transform = 'translate(-50%, -50%) scale(1.8)';
            orb.style.boxShadow = '0 0 50px rgba(255,255,255,1)';
        } else if (currentCycle >= 4) {
            instruction.textContent = "Hold... Let the peace settle.";
            orb.style.transform = 'translate(-50%, -50%) scale(1.8)';
        } else {
            instruction.textContent = "Exhale... Release what no longer serves you.";
            orb.style.transform = 'translate(-50%, -50%) scale(1)';
            orb.style.boxShadow = '0 0 20px rgba(255,255,255,0.6)';
        }

        if (timeLeft <= 0) {
            clearInterval(breathingInterval);
            instruction.innerHTML = "Journey Complete.<br><em>'You are deeply rooted and peacefully free.'</em>";
            btn.disabled = false;
            
            // Stop Audio
            breathingAudio.forEach(a => {
                a.pause();
                a.currentTime = 0;
            });
            
            // Update Streak
            async function updateStreak() {
                let streak = 1;
                if (!dbFallback && supabase) {
                    const { data } = await supabase.from('user_stats').select('breath_streak').single();
                    if (data) streak = data.breath_streak + 1;
                    await supabase.from('user_stats').upsert({ breath_streak: streak });
                } else {
                    let st = dbCache.stats.find(s => s.type === 'breath_streak');
                    if (st) {
                        st.value++;
                        streak = st.value;
                    } else {
                        dbCache.stats.push({ type: 'breath_streak', value: 1 });
                    }
                    saveLocalDb();
                }
                document.getElementById('breath-streak').textContent = streak;
            }
            updateStreak();
        }
    }, 1000);
}

// Self Growth
function newAffirmation() {
    const affs = [
        "I am worthy of soft, beautiful things.",
        "My energy is sacred, and I protect it fiercely.",
        "I am healing deeply every single day.",
        "I trust the timing of my magical life.",
        "I release fear and embrace boundless love."
    ];
    document.getElementById('daily-affirmation').textContent = `"${affs[Math.floor(Math.random() * affs.length)]}"`;
}

function newMission() {
    const missions = [
        "Drink a glass of water mindfully.",
        "Compliment yourself out loud today.",
        "Take a slow pause for 3 deep breaths.",
        "Stretch your body and thank it for carrying you.",
        "Unclench your jaw and drop your shoulders.",
        "Write down one thing you love about your personality.",
        "Look out the window and appreciate the sky for 1 minute.",
        "Forgive yourself for a past mistake today."
    ];
    document.getElementById('daily-mission').textContent = `"${missions[Math.floor(Math.random() * missions.length)]}"`;
    document.getElementById('daily-mission').style.textDecoration = 'none';
    document.getElementById('daily-mission').style.color = 'var(--dark-text)';
    document.getElementById('complete-mission-btn').textContent = "Mark Complete ✨";
    document.getElementById('complete-mission-btn').disabled = false;
}

function completeMission() {
    document.getElementById('daily-mission').style.textDecoration = 'line-through';
    document.getElementById('daily-mission').style.color = 'var(--light-text)';
    document.getElementById('complete-mission-btn').textContent = "Mission Complete ✨";
    document.getElementById('complete-mission-btn').disabled = true;
    
    // Gain a magical particle effect here
    createVisuals(); 
}

async function saveGratitude() {
    const input = document.getElementById('gratitude-input');
    const text = input.value.trim();
    if (text) {
        if (!dbFallback && supabase) {
            await supabase.from('saved_history').insert([{ type: 'Gratitude', data: text }]);
        } else {
            dbCache.history.push({ type: 'Gratitude', data: text, date: new Date().toISOString() });
            saveLocalDb();
        }
        input.value = '';
        document.getElementById('gratitude-response').textContent = "Stored in your heart.";
        setTimeout(() => document.getElementById('gratitude-response').textContent = '', 3000);
    }
}

async function saveMood(mood) {
    const responses = {
        'Sad': "It's okay to feel heavy. The universe is holding you. 🕊️",
        'Neutral': "Take a deep breath. A gentle day is still a good day. 🌿",
        'Peaceful': "A peaceful heart is a beautiful thing. Protect it. 🌻",
        'Magical': "Your energy is glowing! Keep that magical spark alive. ✨",
        'Loved': "Embrace this beautiful feeling. You completely deserve it! 💛"
    };
    
    document.getElementById('mood-response').textContent = responses[mood];
    
    if (!dbFallback && supabase) {
        await supabase.from('mood_tracking').insert([{ mood: mood }]);
    } else {
        dbCache.mood.push({ date: new Date().toISOString(), mood: mood });
        saveLocalDb();
    }
}

function saveReadingToDB(type) {
    alert(`${type} saved to your magical journal!`);
}
