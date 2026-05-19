// WAY TO YOU - Magical Journal Logic

// Supabase Setup
let supabase = null;
let dbFallback = true; // Set to true if Supabase isn't configured
let dbCache = {
    journal: []
};

let saveTimeout = null;
const container = document.getElementById('diary-container');
const textArea = document.getElementById('diary-text');

document.addEventListener('DOMContentLoaded', async () => {
    // Set Date & Time
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('diary-date').textContent = now.toLocaleDateString('en-US', options);
    document.getElementById('diary-time').textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // Initialize Supabase
    try {
        const envRes = await fetch('/api/env');
        const envData = await envRes.json();
        if (envData.SUPABASE_URL && envData.SUPABASE_URL !== '[YOUR_SUPABASE_URL]') {
            supabase = supabase.createClient(envData.SUPABASE_URL, envData.SUPABASE_ANON_KEY);
            dbFallback = false;
        } else {
            loadLocalDb();
        }
    } catch (e) {
        loadLocalDb();
    }

    loadTodayEntry();

    // Auto-save logic
    textArea.addEventListener('input', () => {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveEntry, 2000);
    });

    setupStickers();
});

function loadLocalDb() {
    const saved = localStorage.getItem('hearYouJournal');
    if (saved) dbCache = JSON.parse(saved);
}

function saveLocalDb() {
    localStorage.setItem('hearYouJournal', JSON.stringify(dbCache));
}

async function loadTodayEntry() {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    let content = '';
    let stickersStr = null;
    
    if (!dbFallback && supabase) {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session) {
            const { data } = await supabase
                .from('journal_entries')
                .select('*')
                .eq('user_id', sessionData.session.user.id)
                .gte('date', today + 'T00:00:00Z')
                .limit(1)
                .single();
            if (data) {
                content = data.content;
                stickersStr = data.stickers ? JSON.stringify(data.stickers) : null;
            }
        }
    } else {
        const entry = dbCache.journal.find(e => e.date.startsWith(today));
        if (entry) {
            content = entry.content;
            stickersStr = entry.stickers;
        }
    }

    textArea.value = content || '';
    
    // Load stickers
    if (stickersStr) {
        try {
            const stickers = JSON.parse(stickersStr);
            if (Array.isArray(stickers)) {
                stickers.forEach(s => placeStickerAbsolute(s.char, s.x, s.y));
            }
        } catch (e) {
            console.error("Failed to parse stickers", e);
        }
    }
}

async function saveEntry() {
    const content = textArea.value;
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();
    
    // Gather stickers
    const placedStickers = document.querySelectorAll('.placed-sticker');
    let stickersData = [];
    placedStickers.forEach(el => {
        stickersData.push({
            char: el.textContent,
            x: el.style.left,
            y: el.style.top
        });
    });
    
    const stickersStr = JSON.stringify(stickersData);

    if (!dbFallback && supabase) {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session) {
            const userId = sessionData.session.user.id;
            const { data } = await supabase
                .from('journal_entries')
                .select('id')
                .eq('user_id', userId)
                .gte('date', today + 'T00:00:00Z')
                .limit(1)
                .single();
                
            if (data) {
                await supabase.from('journal_entries').update({ content: content, stickers: stickersData }).eq('id', data.id);
            } else {
                await supabase.from('journal_entries').insert([{ user_id: userId, content: content, stickers: stickersData, date: now }]);
            }
        }
    } else {
        const entryIndex = dbCache.journal.findIndex(e => e.date.startsWith(today));
        if (entryIndex !== -1) {
            dbCache.journal[entryIndex].content = content;
            dbCache.journal[entryIndex].stickers = stickersStr;
        } else {
            dbCache.journal.push({ date: now, content: content, stickers: stickersStr });
        }
        saveLocalDb();
    }
}

// Sticker Drag and Drop Logic
function setupStickers() {
    const stickers = document.querySelectorAll('.sticker-item');
    
    stickers.forEach(sticker => {
        sticker.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', e.target.dataset.sticker);
        });
    });

    container.addEventListener('dragover', (e) => {
        e.preventDefault(); // Allow drop
    });

    container.addEventListener('drop', (e) => {
        e.preventDefault();
        const char = e.dataTransfer.getData('text/plain');
        if (char) {
            const rect = container.getBoundingClientRect();
            // Calculate absolute position relative to container
            const x = (e.clientX - rect.left - 20) + 'px'; 
            const y = (e.clientY - rect.top - 20) + 'px';
            placeStickerAbsolute(char, x, y);
            saveEntry();
        }
    });
}

let activeDrag = null;

function placeStickerAbsolute(char, x, y) {
    const el = document.createElement('span');
    el.className = 'placed-sticker';
    el.textContent = char;
    el.style.left = x;
    el.style.top = y;
    
    // Allow dragging placed stickers to move or remove them
    el.addEventListener('mousedown', (e) => {
        activeDrag = el;
        let shiftX = e.clientX - el.getBoundingClientRect().left;
        let shiftY = e.clientY - el.getBoundingClientRect().top;

        function moveAt(pageX, pageY) {
            const containerRect = container.getBoundingClientRect();
            activeDrag.style.left = pageX - containerRect.left - shiftX + 'px';
            activeDrag.style.top = pageY - containerRect.top - shiftY + 'px';
        }

        function onMouseMove(event) {
            moveAt(event.pageX, event.pageY);
        }

        document.addEventListener('mousemove', onMouseMove);

        document.onmouseup = function() {
            document.removeEventListener('mousemove', onMouseMove);
            document.onmouseup = null;
            activeDrag = null;
            saveEntry(); // Save new position
        };
    });
    
    el.ondragstart = function() {
        return false;
    };

    container.appendChild(el);
}
