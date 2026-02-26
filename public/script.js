/* Web Audio API Setup */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playErrorSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.5);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.5);
}

function playSiren() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();

    let isHigh = true;
    setInterval(() => {
        osc.frequency.value = isHigh ? 600 : 450;
        isHigh = !isHigh;
    }, 400);
}

/* Boot Sequence */
window.onload = () => {
    setTimeout(() => {
        const bootScreen = document.getElementById('boot-screen');
        if (bootScreen) {
            bootScreen.style.opacity = '0';
            setTimeout(() => {
                bootScreen.style.display = 'none';
            }, 500);
        }
    }, 2000);

    // Bind double click to all files
    document.querySelectorAll('.file').forEach(f => {
        f.addEventListener('dblclick', function () {
            openFile(this);
        });
    });
};

/* Clock Logic */
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const dateString = now.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: 'numeric' });
    document.getElementById('clock-time').textContent = timeString;
    document.getElementById('clock-date').textContent = dateString;
}
setInterval(updateClock, 1000);
updateClock();

/* Selection Logic */
function selectIcon(element) {
    document.querySelectorAll('.icon').forEach(icon => icon.classList.remove('selected'));
    element.classList.add('selected');
}

/* Infection Logic */
let isInfected = false;

function triggerInfection() {
    if (isInfected) return;
    isInfected = true;

    // 1. Visually "Crash" or "Freeze" momentarily
    const desktop = document.getElementById('desktop');
    desktop.style.cursor = "wait";

    setTimeout(() => {
        // 2. Change Background to Black
        document.body.classList.add('infected');

        // 3. Hide Taskbar (It's gone in safe mode / locked mode typically)
        document.getElementById('taskbar').classList.add('hidden');

        // Play Siren Sound
        playSiren();

        // Close any open windows
        document.querySelectorAll('.app-window').forEach(w => w.classList.add('d-none'));

        // 4. Encrypt Files sequentially (File by File)
        const files = document.querySelectorAll('.file');
        files.forEach((file, index) => {
            setTimeout(() => {
                file.classList.add('locked-file');
                const label = file.querySelector('.icon-label');
                if (!label.textContent.includes(".WNCRY")) {
                    label.textContent += ".WNCRY";
                }
            }, index * 800);
        });

        // 5. Show Ransomware GUI with a fade in after all files are "encrypted"
        setTimeout(() => {
            const gui = document.getElementById('ransomGui');
            gui.style.display = 'flex';
            // Force reflow
            void gui.offsetWidth;
            gui.style.opacity = '1';

            // 6. Start countdowns
            startTimers();
        }, files.length * 800 + 500);

    }, 1500); // 1.5s delay for "installing" feel
}

/* UAC Logic */
function showUAC() {
    document.getElementById('uac-prompt').classList.remove('d-none');
}

function closeUAC() {
    document.getElementById('uac-prompt').classList.add('d-none');
}

function acceptUAC() {
    closeUAC();
    playErrorSound();
    triggerInfection();
}

/* File Viewer Logic */
const fileContents = {
    'Confidential Docs': 'Folder is empty.',
    'passwords.txt': 'admin: P@ssw0rd123<br>bank: 4421-XXXX-XXXX-1234<br>email: secret_email_pw!',
    'Family_Trip.jpg': '<img src="https://images.unsplash.com/photo-1506744626753-1facc0a377df?auto=format&fit=crop&w=400&q=80" style="width:100%">'
};

function openFile(element) {
    const label = element.querySelector('.icon-label').textContent;
    const originalLabel = label.replace('.WNCRY', '');
    const viewer = document.getElementById('file-viewer');
    const title = document.getElementById('file-viewer-title');
    const content = document.getElementById('file-viewer-content');

    viewer.classList.remove('d-none');
    title.textContent = label;

    if (isInfected) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
        let garbled = '';
        for (let i = 0; i < 400; i++) garbled += chars.charAt(Math.floor(Math.random() * chars.length));
        content.innerHTML = `<div style="word-wrap: break-word; color: red;">${garbled}</div>`;
    } else {
        content.innerHTML = fileContents[originalLabel] || 'Content not available.';
    }
}

function closeWindow(id) {
    document.getElementById(id).classList.add('d-none');
}

/* Task Manager Blocking Simulation */
function openTaskManager() {
    if (isInfected) {
        alert('Task Manager has been disabled by your administrator.');
    } else {
        document.getElementById('task-manager').classList.remove('d-none');
    }
}

window.addEventListener('keydown', (e) => {
    // Browsers block Ctrl+Shift+Esc, so providing Ctrl+M as a fallback shortcut
    if (e.ctrlKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        openTaskManager();
    }
});

function minimizeRansom() {
    document.getElementById('ransomGui').style.display = 'none';
    document.getElementById('minimized-ransom').classList.remove('d-none');
}

function maximizeRansom() {
    document.getElementById('minimized-ransom').classList.add('d-none');
    document.getElementById('ransomGui').style.display = 'flex';
}

/* Ransomware GUI Logic */
function checkPayment() {
    const status = document.getElementById('statusMsg');
    status.textContent = "Checking blockchain...";
    status.style.color = "yellow";

    setTimeout(() => {
        status.textContent = "Payment not found. Retrying in 5s...";
        status.style.color = "red";
    }, 2000);
}

function closeRansom() {
    // Prevent Closing
    const gui = document.getElementById('ransomGui');
    gui.classList.add('glitch'); // Shake animation
    setTimeout(() => gui.classList.remove('glitch'), 200);
    alert("System Locked. Decryptor cannot be closed.");
}

function startTimers() {
    // Simple countdown logic simulation
    let t1 = 2 * 24 * 60 * 60 + 23 * 60 * 60; // 2 days 23 hours
    let t2 = 4 * 24 * 60 * 60; // 4 days

    setInterval(() => {
        t1--; t2--;
        document.getElementById('timer1').textContent = formatTime(t1);
        document.getElementById('timer2').textContent = formatTime(t2);
    }, 1000);
}

function formatTime(seconds) {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${d.toString().padStart(2, '0')}:${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
