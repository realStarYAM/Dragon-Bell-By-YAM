/* ============================================
   WINDOWS 95/98/XP/VISTA/7/8 – SABOTAGE MODE
   JavaScript avec Audio Unlock et Windows 8
   ============================================ */

// ================================
// === AUDIO UNLOCK SYSTEM ===
// ================================

let audioUnlocked = false;
let audioContext = null;

function unlockAudio() {
    if (audioUnlocked) return;

    // Créer AudioContext pour débloquer
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
    } catch (e) { }

    // Jouer tous les sons en silence pour les débloquer
    document.querySelectorAll('audio').forEach(function (audio) {
        audio.volume = 0;
        audio.play().then(function () {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = 0.6;
        }).catch(function () { });
    });

    audioUnlocked = true;
    console.log('🔊 Audio débloqué !');
}

// Débloquer au premier clic
document.addEventListener('click', unlockAudio, { once: true });

// ================================
// === CONFIGURATION PAR OS ===
// ================================

const OS_CONFIG = {
    win95: {
        name: '95',
        title: 'À propos de Windows 95',
        titleText: 'Microsoft® Windows 95',
        version: 'Version 4.00.950 – Freezer Edition',
        status: '',
        cpu: '🖥️ Processeur : Pentium 75 MHz <span class="error">(SABOTÉ)</span>',
        ram: '💾 Mémoire : 16 Mo RAM <span class="error">(8 Mo gelés)</span>',
        extra: '📀 Espace : 0 Ko disponibles',
        mode: 'Destruction imminente',
        modeClass: 'error blink',
        banner: '⚠️ SYSTÈME SABOTÉ PAR FREEZER ⚠️',
        bannerClass: '',
        hacked: 'Modifié par Freezer Corp.',
        hackedClass: 'hacked',
        shutdownText: 'Arrêt de Windows 95...',
        shutdownWarning: '⚠️ FREEZER BLOQUE L\'ARRÊT ⚠️',
        logo: 'image/win95_logo.png',
        start: 'image/start95.png',
        iconPc: 'image/icon_pc.png',
        iconTrash: 'image/icon_trash.png',
        iconPcLabel: 'Poste de travail',
        iconTrashLabel: 'Corbeille',
        dialogues: [],
        isStable: false,
        canRepair: false
    },
    win98: {
        name: '98',
        title: 'À propos de Windows 98',
        titleText: 'Microsoft® Windows 98',
        version: 'Version 4.10.1998 – Freezer Edition',
        status: '',
        cpu: '🖥️ Processeur : Pentium II 300 MHz <span class="error">(SABOTÉ)</span>',
        ram: '💾 Mémoire : 32 Mo RAM <span class="error">(16 Mo gelés)</span>',
        extra: '📀 Espace : 0 Ko disponibles',
        mode: 'Destruction imminente',
        modeClass: 'error blink',
        banner: '⚠️ SYSTÈME SABOTÉ PAR FREEZER ⚠️',
        bannerClass: '',
        hacked: 'Modifié par Freezer Corp.',
        hackedClass: 'hacked',
        shutdownText: 'Arrêt de Windows 98...',
        shutdownWarning: '⚠️ FREEZER BLOQUE L\'ARRÊT ⚠️',
        logo: 'image/win98_logo.png',
        start: 'image/start98.png',
        iconPc: 'image/icon_pc.png',
        iconTrash: 'image/icon_trash.png',
        iconPcLabel: 'Poste de travail',
        iconTrashLabel: 'Corbeille',
        dialogues: [],
        isStable: false,
        canRepair: false
    },
    winxp: {
        name: 'XP',
        title: 'À propos de Windows XP',
        titleText: 'Microsoft® Windows XP',
        version: 'Version 5.1 (Build 2600) – Freezer Edition',
        status: '',
        cpu: '🖥️ Processeur : Pentium 4 1.6 GHz <span class="error">(SABOTÉ)</span>',
        ram: '💾 Mémoire : 128 Mo RAM <span class="error">(32 Mo gelés)</span>',
        extra: '📀 Espace : 0 Ko disponibles',
        mode: 'Destruction imminente',
        modeClass: 'error blink',
        banner: '⚠️ SYSTÈME SABOTÉ PAR FREEZER ⚠️',
        bannerClass: '',
        hacked: 'Modifié par Freezer Corp.',
        hackedClass: 'hacked',
        shutdownText: 'Arrêt de Windows XP...',
        shutdownWarning: '⚠️ FREEZER BLOQUE L\'ARRÊT ⚠️',
        logo: 'image/winxp_logo.png',
        start: 'image/startxp.png',
        iconPc: 'image/icon_pcxp.png',
        iconTrash: 'image/icon_trashxp.png',
        iconPcLabel: 'Poste de travail',
        iconTrashLabel: 'Corbeille',
        dialogues: [],
        isStable: false,
        canRepair: false
    },
    winvista: {
        name: 'Vista',
        title: 'À propos de Windows Vista',
        titleText: 'Microsoft® Windows Vista',
        version: 'Version 6.0 (Build 6000) – Freezer Edition',
        status: '',
        cpu: '🖥️ Processeur : Core 2 Duo <span class="error">(SABOTÉ)</span>',
        ram: '💾 Mémoire : 512 Mo RAM <span class="error">(128 Mo gelés)</span>',
        extra: '🔐 Sécurité : UAC <span class="error">DÉSACTIVÉ</span>',
        mode: 'CATASTROPHE TOTALE',
        modeClass: 'error blink',
        banner: '⚠️ SYSTÈME SABOTÉ PAR FREEZER ⚠️',
        bannerClass: '',
        hacked: 'Modifié par Freezer Corp.',
        hackedClass: 'hacked',
        shutdownText: 'Arrêt de Windows Vista...',
        shutdownWarning: '⚠️ FREEZER BLOQUE L\'ARRÊT ⚠️',
        logo: 'image/winvista_logo.png',
        start: 'image/winvista_logo.png',
        iconPc: 'image/icon_pcvista.png',
        iconTrash: 'image/icon_trashvista.png',
        iconPcLabel: 'Ordinateur',
        iconTrashLabel: 'Corbeille',
        dialogues: [
            "..."
        ],
        isStable: false,
        canRepair: false
    },
    win7: {
        name: '7',
        title: 'À propos de Windows 7',
        titleText: 'Microsoft® Windows 7',
        version: 'Version 6.1 – Freezer Edition',
        status: '✅ État : SYSTÈME STABILISÉ',
        cpu: '🖥️ Processeur : Core 2 Duo <span class="success">(OPÉRATIONNEL)</span>',
        ram: '💾 Mémoire : 4 Go RAM <span class="success">(OK)</span>',
        extra: '🔐 Sécurité : <span class="success">ACTIVE</span>',
        mode: 'SAUVEUR ACTIVÉ',
        modeClass: 'success',
        banner: '✅ WINDOWS 7 REPREND LE CONTRÔLE ✅',
        bannerClass: 'stable',
        hacked: 'Freezer repoussé !',
        hackedClass: 'success',
        shutdownText: 'Windows 7 reprend le contrôle...',
        shutdownWarning: '✅ Système stabilisé',
        logo: 'image/win7_logo.png',
        start: 'image/win7_logo.png',
        iconPc: 'image/icon_pcvista.png',
        iconTrash: 'image/icon_trashvista.png',
        iconPcLabel: 'Ordinateur',
        iconTrashLabel: 'Corbeille (réparée)',
        dialogues: [
            "Ok."
        ],
        isStable: true,
        canRepair: true
    },
    win8: {
        name: '8',
        title: 'À propos de Windows 8',
        titleText: 'Microsoft® Windows 8',
        version: 'Version 6.2 – Freezer Edition',
        status: '🔲 Interface Metro activée',
        cpu: '🖥️ Processeur : Core i5 <span class="success">(OPÉRATIONNEL)</span>',
        ram: '💾 Mémoire : 8 Go RAM <span class="success">(OK)</span>',
        extra: '🔲 Mode : <span class="success">METRO UI</span>',
        mode: 'INTERFACE BIZARRE',
        modeClass: 'success',
        banner: '🔲 WINDOWS 8 – INTERFACE DIFFÉRENTE 🔲',
        bannerClass: 'metro',
        hacked: 'Freezer est confus !',
        hackedClass: 'success',
        shutdownText: 'Écran de verrouillage...',
        shutdownWarning: '🔓 Déblocage requis',
        logo: 'image/win8_logo.png',
        start: 'image/win8_logo.png',
        iconPc: 'image/icon_pcvista.png',
        iconTrash: 'image/icon_trashvista.png',
        iconPcLabel: 'Ce PC',
        iconTrashLabel: 'Corbeille',
        dialogues: [
            "Hm."
        ],
        isStable: true,
        canRepair: false
    },
    win10: {
        name: '10',
        title: 'À propos de Windows 10',
        titleText: 'Microsoft® Windows 10',
        version: 'Version 10.0 – Freezer Edition',
        status: '🖥️ Interface Fluent Design',
        cpu: '🖥️ Processeur : Core i7 <span class="success">(OPÉRATIONNEL)</span>',
        ram: '💾 Mémoire : 16 Go RAM <span class="success">(OK)</span>',
        extra: '🔐 Windows Defender : <span class="error">CONTOURNÉ</span>',
        mode: 'FREEZER INFILTRÉ',
        modeClass: 'error blink',
        banner: '⚠️ WINDOWS 10 INFECTÉ PAR FREEZER ⚠️',
        bannerClass: '',
        hacked: 'Cortana désactivée par Freezer',
        hackedClass: 'hacked',
        shutdownText: 'Arrêt de Windows 10...',
        shutdownWarning: '⚠️ FREEZER BLOQUE CORTANA ⚠️',
        logo: 'image/win10_logo.png',
        start: 'image/win10_logo.png',
        iconPc: 'image/icon_pc10.png',
        iconTrash: 'image/icon_trash10.png',
        iconPcLabel: 'Ce PC',
        iconTrashLabel: 'Corbeille',
        dialogues: [
            "Compris."
        ],
        isStable: false,
        canRepair: false
    },
    win11: {
        name: '11',
        title: 'À propos de Windows 11',
        titleText: 'Microsoft® Windows 11',
        version: 'Version 26H2 – Freezer Edition',
        status: '🟢 État : SYSTÈME ULTRA STABLE',
        cpu: '🖥️ Processeur : Core i9 <span class="success">(CALME ABSOLU)</span>',
        ram: '💾 Mémoire : 32 Go RAM <span class="success">(OPTIMAL)</span>',
        extra: '🔒 Sécurité : TPM 2.0 + Secure Boot + IA active',
        mode: 'FORME PARFAITE',
        modeClass: 'success',
        banner: '✅ WINDOWS 11 26H2 A ATTEINT SA FORME PARFAITE ✅',
        bannerClass: 'stable',
        hacked: 'Freezer définitivement neutralisé',
        hackedClass: 'success',
        shutdownText: 'Windows 11 se prépare...',
        shutdownWarning: '✅ Système sécurisé',
        logo: 'image/win11_logo.png',
        start: 'image/win11_logo.png',
        iconPc: 'image/icon_pc11.png',
        iconTrash: 'image/icon_trash11.png',
        iconPcLabel: 'Ce PC',
        iconTrashLabel: 'Corbeille',
        dialogues: [
            "C'est stable."
        ],
        isStable: true,
        canRepair: true,
        isFinal: true
    }
};

// ================================
// === ÉLÉMENTS DU DOM ===
// ================================

const clickToStart = document.getElementById('click-to-start');
const startExperienceBtn = document.getElementById('start-experience-btn');
const promptLogo = document.getElementById('prompt-logo');
const bootScreen = document.getElementById('boot-screen');
const bootLogo = document.getElementById('boot-logo');
const bootText = document.getElementById('boot-text');
const bootSubtext = document.getElementById('boot-subtext');
const desktop = document.getElementById('desktop');
const shutdownScreen = document.getElementById('shutdown-screen');
const shutdownText = document.getElementById('shutdown-text');
const shutdownWarning = document.getElementById('shutdown-warning');
const modeSwitcher = document.getElementById('mode-switcher');
const win7Hero = document.getElementById('win7-hero');
const win8Lock = document.getElementById('win8-lock');
const win11Hero = document.getElementById('win11-hero');
const lockTime = document.getElementById('lock-time');

const aboutWindow = document.getElementById('about-window');
const errorPopup = document.getElementById('error-popup');
const errorMessage = document.getElementById('error-message');

const aboutLogo = document.getElementById('about-logo');
const aboutTitlebarLogo = document.getElementById('about-titlebar-logo');
const aboutTitle = document.getElementById('about-title');
const aboutTitleText = document.getElementById('about-title-text');
const aboutVersion = document.getElementById('about-version');
const aboutStatus = document.getElementById('about-status');
const aboutHacked = document.getElementById('about-hacked');
const sabotageBanner = document.getElementById('sabotage-banner');
const infoCpu = document.getElementById('info-cpu');
const infoRam = document.getElementById('info-ram');
const infoExtra = document.getElementById('info-extra');
const infoMode = document.getElementById('info-mode');

const iconPc = document.getElementById('icon-pc');
const iconTrash = document.getElementById('icon-trash');
const iconPcLabel = document.getElementById('icon-pc-label');
const iconTrashLabel = document.getElementById('icon-trash-label');

const taskbar = document.getElementById('taskbar');
const startBtn = document.getElementById('start-btn');
const startImg = document.getElementById('start-img');
const startMenu = document.getElementById('start-menu');
const sidebarVersion = document.getElementById('sidebar-version');
const clockElement = document.getElementById('clock');
const volumeIcon = document.getElementById('volume-icon');

const btnWin95 = document.getElementById('btn-win95');
const btnWin98 = document.getElementById('btn-win98');
const btnWinXP = document.getElementById('btn-winxp');
const btnWinVista = document.getElementById('btn-winvista');
const btnWin7 = document.getElementById('btn-win7');
const btnWin8 = document.getElementById('btn-win8');
const btnWin10 = document.getElementById('btn-win10');
const btnWin11 = document.getElementById('btn-win11');
const testSoundBtn = document.getElementById('test-sound-btn');

const closeAboutBtn = document.getElementById('close-about');
const okBtn = document.getElementById('ok-btn');
const closeErrorBtn = document.getElementById('close-error');
const errorOkBtn = document.getElementById('error-ok-btn');

const gokuCharacter = document.getElementById('goku-character');
const dialogueBubble = document.getElementById('dialogue-bubble');
const bubbleText = dialogueBubble.querySelector('.bubble-text');
const freezerHidden = document.getElementById('freezer-hidden');

const vistaCrash = document.getElementById('vista-crash');
const vistaFlash = document.getElementById('vista-flash');
const crashCloseBtn = document.getElementById('crash-close');

// === BULMA SCENE ELEMENTS ===
const win11Notification = document.getElementById('win11-notification');
const bulmaCharacter = document.getElementById('bulma-character');
const bulmaBubble = document.getElementById('bulma-bubble');
const bulmaBubbleText = bulmaBubble ? bulmaBubble.querySelector('.bubble-text') : null;
const audioBulmaCall = document.getElementById('audio-bulma-call');

// ================================
// === AUDIO ===
// ================================

const AUDIO = {
    win95: {
        startup: document.getElementById('audio-startup-95'),
        ding: document.getElementById('audio-ding-95'),
        error: document.getElementById('audio-error-95'),
        shutdown: null
    },
    win98: {
        startup: document.getElementById('audio-startup-98'),
        ding: document.getElementById('audio-ding-95'),
        error: document.getElementById('audio-error-98'),
        shutdown: document.getElementById('audio-shutdown-98')
    },
    winxp: {
        startup: document.getElementById('audio-startup-xp'),
        ding: document.getElementById('audio-ding-xp'),
        error: document.getElementById('audio-error-xp'),
        shutdown: document.getElementById('audio-shutdown-xp')
    },
    winvista: {
        startup: document.getElementById('audio-startup-vista'),
        ding: document.getElementById('audio-ding-vista'),
        error: document.getElementById('audio-error-vista'),
        shutdown: document.getElementById('audio-shutdown-vista')
    },
    win7: {
        startup: document.getElementById('audio-startup-vista'),
        ding: document.getElementById('audio-ding-vista'),
        error: document.getElementById('audio-error-vista'),
        shutdown: document.getElementById('audio-shutdown-vista')
    },
    win8: {
        startup: document.getElementById('audio-startup-8'),
        ding: document.getElementById('audio-ding-8'),
        error: document.getElementById('audio-error-8'),
        shutdown: document.getElementById('audio-shutdown-98'),
        unlock: document.getElementById('audio-unlock-8'),
        notif: document.getElementById('audio-notif-8')
    },
    win10: {
        startup: document.getElementById('audio-startup-10'),
        ding: document.getElementById('audio-ding-10'),
        error: document.getElementById('audio-error-10'),
        shutdown: null,
        unlock: document.getElementById('audio-unlock-10')
    },
    win11: {
        startup: document.getElementById('audio-startup-11'),
        ding: document.getElementById('audio-ding-11'),
        error: document.getElementById('audio-error-11'),
        shutdown: null
    }
};

// ================================
// === ÉTAT ===
// ================================

let currentMode = localStorage.getItem('windowsMode') || 'win95';
let isStartMenuOpen = false;
let audioEnabled = true;
let dialogueInterval = null;
let dialogueIndex = 0;
let currentDialogues = OS_CONFIG.win95.dialogues;
let vistaCatastropheTimeout = null;

// ================================
// === AUDIO MANAGER ===
// ================================

let currentAudio = null;

function playSound(audio) {
    if (!audioEnabled || !audio) return;
    if (currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    try {
        audio.currentTime = 0;
        audio.volume = 0.6;
        audio.play().catch(function () { });
        currentAudio = audio;
    } catch (e) { }
}

function playStartup() {
    var audio = AUDIO[currentMode].startup || AUDIO.win95.startup;
    playSound(audio);
}

function playDing() {
    var audio = AUDIO[currentMode].ding || AUDIO.win95.ding;
    playSound(audio);
}

function playError() {
    var audio = AUDIO[currentMode].error || AUDIO.win95.error;
    playSound(audio);
}

function playShutdown() {
    var audio = AUDIO[currentMode].shutdown;
    if (audio) playSound(audio);
}

function playUnlock() {
    if (AUDIO.win8.unlock) playSound(AUDIO.win8.unlock);
}

volumeIcon.addEventListener('click', function () {
    audioEnabled = !audioEnabled;
    volumeIcon.textContent = audioEnabled ? '🔊' : '🔇';
    if (audioEnabled) playDing();
});

// ================================
// === GESTION DU MODE ===
// ================================

function setMode(mode, playStartupSound, showSpecialScreen) {
    clearVistaCatastrophe();
    if (typeof clearBulmaScene === 'function') clearBulmaScene();

    currentMode = mode;
    localStorage.setItem('windowsMode', mode);
    document.body.setAttribute('data-mode', mode);

    var config = OS_CONFIG[mode];
    currentDialogues = config.dialogues;

    // Boutons switch
    btnWin95.classList.toggle('active', mode === 'win95');
    btnWin98.classList.toggle('active', mode === 'win98');
    btnWinXP.classList.toggle('active', mode === 'winxp');
    btnWinVista.classList.toggle('active', mode === 'winvista');
    btnWin7.classList.toggle('active', mode === 'win7');
    btnWin8.classList.toggle('active', mode === 'win8');
    btnWin10.classList.toggle('active', mode === 'win10');
    btnWin11.classList.toggle('active', mode === 'win11');

    // Images
    promptLogo.src = config.logo;
    bootLogo.src = config.logo;
    aboutLogo.src = config.logo;
    aboutTitlebarLogo.src = config.logo;
    startImg.src = config.start;
    if (iconPc) iconPc.src = config.iconPc;
    if (iconTrash) iconTrash.src = config.iconTrash;
    if (iconPcLabel) iconPcLabel.textContent = config.iconPcLabel;
    if (iconTrashLabel) iconTrashLabel.textContent = config.iconTrashLabel;

    // Textes
    bootText.textContent = 'Démarrage de Windows ' + config.name + '...';
    if (bootSubtext) bootSubtext.textContent = config.isStable ? 'Mode Stable' : 'Freezer Edition™';
    aboutTitle.textContent = config.title;
    aboutTitleText.textContent = config.titleText;
    aboutVersion.textContent = config.version;
    if (aboutStatus) aboutStatus.textContent = config.status;
    if (aboutHacked) { aboutHacked.textContent = config.hacked; aboutHacked.className = config.hackedClass; }
    if (shutdownText) shutdownText.textContent = config.shutdownText;
    if (shutdownWarning) shutdownWarning.textContent = config.shutdownWarning;
    sidebarVersion.textContent = config.name;

    if (sabotageBanner) {
        sabotageBanner.textContent = config.banner;
        sabotageBanner.className = 'sabotage-banner' + (config.bannerClass ? ' ' + config.bannerClass : '');
    }

    if (infoCpu) infoCpu.innerHTML = config.cpu;
    if (infoRam) infoRam.innerHTML = config.ram;
    if (infoExtra) infoExtra.innerHTML = config.extra;
    if (infoMode) { infoMode.textContent = config.mode; infoMode.className = config.modeClass; }

    // Freezer
    freezerHidden.classList.remove('visible', 'retreated', 'defeated');
    if (config.isFinal) freezerHidden.classList.add('defeated');
    else if (config.isStable) freezerHidden.classList.add('retreated');

    if (playStartupSound) playStartup();

    // Vista catastrophe
    if (mode === 'winvista') {
        vistaCatastropheTimeout = setTimeout(triggerVistaCatastrophe, 3000);
    }

    // Écrans spéciaux
    if (showSpecialScreen) {
        if (mode === 'win7') showWin7Hero();
        else if (mode === 'win8') showWin8Lock();
        else if (mode === 'win11') showWin11Intro();
    }
}

// ================================
// === WIN7 HERO ===
// ================================

function showWin7Hero() {
    win7Hero.classList.remove('hidden');
    playStartup();
    setTimeout(function () {
        win7Hero.classList.add('hidden');
        showDialogue("Windows 7 est arrivé ! 💪");
    }, 3000);
}

// ================================
// === WIN8 LOCK SCREEN ===
// ================================

function showWin8Lock() {
    updateLockTime();
    win8Lock.classList.remove('hidden');
    playStartup();
}

function updateLockTime() {
    var now = new Date();
    var h = now.getHours().toString().padStart(2, '0');
    var m = now.getMinutes().toString().padStart(2, '0');
    if (lockTime) lockTime.textContent = h + ':' + m;
}

win8Lock.addEventListener('click', function () {
    win8Lock.classList.add('hidden');
    playUnlock();
    showDialogue("Où est le bouton Démarrer ?! 😅");
});

// ================================
// === WIN11 HERO ===
// ================================

function showWin11Hero() {
    win11Hero.classList.remove('hidden');
    playStartup();
    setTimeout(function () {
        win11Hero.classList.add('hidden');
        showDialogue("26H2… c'est la forme parfaite 🔥");
        freezerHidden.classList.add('defeated');
    }, 4000);
}

// ================================
// === WIN11 BULMA INTRO SCENE ===
// ================================

let bulmaIntroPlayed = false;
let bulmaCallAudio = null;

function showWin11Notification(title, text) {
    if (!win11Notification) return;
    var notifTitle = win11Notification.querySelector('.notif-title');
    var notifText = win11Notification.querySelector('.notif-text');
    if (notifTitle) notifTitle.textContent = title;
    if (notifText) notifText.textContent = text;
    win11Notification.classList.remove('hidden', 'hiding');
}

function hideWin11Notification() {
    if (!win11Notification) return;
    win11Notification.classList.add('hiding');
    setTimeout(function () {
        win11Notification.classList.add('hidden');
        win11Notification.classList.remove('hiding');
    }, 400);
}

function showBulmaDialogue(text) {
    if (!bulmaBubble || !bulmaBubbleText) return;
    bulmaBubbleText.textContent = text;
    bulmaBubble.classList.remove('hidden');
    bulmaBubble.style.animation = 'none';
    bulmaBubble.offsetHeight;
    bulmaBubble.style.animation = 'bubblePop 0.3s';
}

function hideBulmaDialogue() {
    if (bulmaBubble) bulmaBubble.classList.add('hidden');
}

function playBulmaCallSound() {
    if (!audioBulmaCall) return null;
    try {
        audioBulmaCall.currentTime = 0;
        audioBulmaCall.volume = 0.7;
        audioBulmaCall.play().catch(function () { });
        return audioBulmaCall;
    } catch (e) { return null; }
}

function stopBulmaCallSound() {
    if (audioBulmaCall && !audioBulmaCall.paused) {
        audioBulmaCall.pause();
        audioBulmaCall.currentTime = 0;
    }
}

function showWin11Intro() {
    // Étape 1: Notification + sonnerie
    showWin11Notification('Appel entrant', 'Bulma 📲');
    playBulmaCallSound();

    // Étape 2: Après 2s, arrêter sonnerie et montrer Bulma
    setTimeout(function () {
        stopBulmaCallSound();
        hideWin11Notification();

        // Montrer Bulma
        if (bulmaCharacter) bulmaCharacter.classList.remove('hidden');

        // Bulle de Bulma
        setTimeout(function () {
            showBulmaDialogue("Goku !! J'ai besoin de toi ! Freezer revient et il touche au système !");

            // Étape 3: Réponse de Goku après 2s
            setTimeout(function () {
                hideBulmaDialogue();
                showDialogue("Compris.");

                // Jouer ding notification
                if (AUDIO.win11 && AUDIO.win11.ding) {
                    playSound(AUDIO.win11.ding);
                }

                // Étape 4: Réponse de Bulma
                setTimeout(function () {
                    showBulmaDialogue("Parfait ! Le système tient, même contre Freezer !");

                    // Étape 5: Cacher Bulma et lancer l'écran hero
                    setTimeout(function () {
                        hideBulmaDialogue();
                        if (bulmaCharacter) bulmaCharacter.classList.add('hidden');
                        showWin11Hero();
                    }, 2500);
                }, 2000);
            }, 2500);
        }, 500);
    }, 4000);
}

function clearBulmaScene() {
    stopBulmaCallSound();
    if (win11Notification) win11Notification.classList.add('hidden');
    if (bulmaCharacter) bulmaCharacter.classList.add('hidden');
    if (bulmaBubble) bulmaBubble.classList.add('hidden');
    bulmaIntroPlayed = false;
}

// ================================
// === VISTA CATASTROPHE ===
// ================================

function triggerVistaCatastrophe() {
    vistaFlash.classList.remove('hidden');
    setTimeout(function () { vistaFlash.classList.add('hidden'); }, 500);
    desktop.classList.add('shake-icons');
    setTimeout(function () {
        vistaCrash.classList.remove('hidden');
        playError();
        showDialogue("FREEZER !! Même Vista n'était pas prêt !");
        freezerHidden.classList.add('visible');
    }, 600);
}

function clearVistaCatastrophe() {
    if (vistaCatastropheTimeout) { clearTimeout(vistaCatastropheTimeout); vistaCatastropheTimeout = null; }
    desktop.classList.remove('shake-icons');
    vistaCrash.classList.add('hidden');
    vistaFlash.classList.add('hidden');
}

if (crashCloseBtn) {
    crashCloseBtn.addEventListener('click', function () {
        vistaCrash.classList.add('hidden');
        desktop.classList.remove('shake-icons');
        playDing();
    });
}

// Switch events
btnWin95.addEventListener('click', function () { if (currentMode !== 'win95') setMode('win95', true, false); });
btnWin98.addEventListener('click', function () { if (currentMode !== 'win98') setMode('win98', true, false); });
btnWinXP.addEventListener('click', function () { if (currentMode !== 'winxp') setMode('winxp', true, false); });
btnWinVista.addEventListener('click', function () { if (currentMode !== 'winvista') setMode('winvista', true, false); });
btnWin7.addEventListener('click', function () { if (currentMode !== 'win7') setMode('win7', false, true); });
btnWin8.addEventListener('click', function () { if (currentMode !== 'win8') setMode('win8', false, true); });
btnWin10.addEventListener('click', function () { if (currentMode !== 'win10') setMode('win10', true, false); });
btnWin11.addEventListener('click', function () { if (currentMode !== 'win11') setMode('win11', false, true); });

// Test Son Button
if (testSoundBtn) {
    testSoundBtn.addEventListener('click', function () {
        playDing();
        console.log('🔊 Test son joué !');
    });
}

// ================================
// === DÉMARRAGE ===
// ================================

startExperienceBtn.addEventListener('click', function () {
    unlockAudio();
    clickToStart.classList.add('hidden');
    bootScreen.classList.remove('hidden');
    modeSwitcher.classList.remove('hidden');

    playStartup();

    setTimeout(function () {
        bootScreen.classList.add('hidden');
        desktop.classList.remove('hidden');
        taskbar.classList.remove('hidden');

        setTimeout(function () {
            openAboutWindow();
            startAutoDialogues();
            if (currentMode === 'winvista') {
                vistaCatastropheTimeout = setTimeout(triggerVistaCatastrophe, 3000);
            }
        }, 800);
    }, 2800);
});

document.addEventListener('DOMContentLoaded', function () {
    setMode(currentMode, false, false);
    updateClock();
    setInterval(updateClock, 1000);
});

// ================================
// === HORLOGE ===
// ================================

function updateClock() {
    var now = new Date();
    var h = now.getHours().toString().padStart(2, '0');
    var m = now.getMinutes().toString().padStart(2, '0');
    clockElement.textContent = h + ':' + m;
}

// ================================
// === DIALOGUES GOKU ===
// ================================

function showDialogue(text) {
    bubbleText.textContent = text;
    dialogueBubble.classList.remove('hidden');
    dialogueBubble.style.animation = 'none';
    dialogueBubble.offsetHeight;
    dialogueBubble.style.animation = 'bubblePop 0.3s';
    setTimeout(function () { dialogueBubble.classList.add('hidden'); }, 2500);
}

function startAutoDialogues() {
    setTimeout(function () {
        showDialogue(currentDialogues[0]);
        dialogueInterval = setInterval(function () {
            dialogueIndex = (dialogueIndex + 1) % currentDialogues.length;
            showDialogue(currentDialogues[dialogueIndex]);
        }, 4000);
    }, 1500);
}

gokuCharacter.addEventListener('click', function () {
    playDing();
    var randomIndex = Math.floor(Math.random() * currentDialogues.length);
    showDialogue(currentDialogues[randomIndex]);
});

// ================================
// === MENU DÉMARRER ===
// ================================

startBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    playDing();
    isStartMenuOpen = !isStartMenuOpen;
    startMenu.classList.toggle('hidden', !isStartMenuOpen);
    startBtn.classList.toggle('active', isStartMenuOpen);
});

document.addEventListener('click', function (e) {
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
        isStartMenuOpen = false;
        startMenu.classList.add('hidden');
        startBtn.classList.remove('active');
    }
});

document.querySelectorAll('.start-menu-items li[data-action]').forEach(function (item) {
    item.addEventListener('click', function () {
        var action = item.dataset.action;
        playDing();
        isStartMenuOpen = false;
        startMenu.classList.add('hidden');
        startBtn.classList.remove('active');

        if (action === 'freezer') openAboutWindow();
        else if (action === 'shutdown') showShutdown();
        else if (action === 'programs') showDialogue('📂 Programmes accessibles !');
        else if (action === 'documents') showDialogue('📄 Documents ouverts !');
    });
});

// ================================
// === FENÊTRE À PROPOS ===
// ================================

function openAboutWindow() {
    aboutWindow.classList.remove('hidden');
    var config = OS_CONFIG[currentMode];
    setTimeout(function () {
        if (config.isStable) freezerHidden.classList.add('retreated');
        else freezerHidden.classList.add('visible');
    }, 400);
    if (!config.isStable) playError();
    else playDing();
}

function closeAboutWindow() {
    aboutWindow.classList.add('hidden');
    if (!OS_CONFIG[currentMode].isStable) freezerHidden.classList.remove('visible');
    playDing();
}

closeAboutBtn.addEventListener('click', closeAboutWindow);
okBtn.addEventListener('click', closeAboutWindow);

// ================================
// === POPUP ERREUR ===
// ================================

function showErrorPopup(message) {
    if (errorMessage && message) errorMessage.textContent = message;
    errorPopup.classList.remove('hidden');
    playError();
}

function closeErrorPopup() {
    errorPopup.classList.add('hidden');
    playDing();
}

closeErrorBtn.addEventListener('click', closeErrorPopup);
errorOkBtn.addEventListener('click', closeErrorPopup);

// ================================
// === ICÔNES BUREAU ===
// ================================

document.querySelectorAll('.desktop-icon').forEach(function (icon) {
    icon.addEventListener('dblclick', function () {
        var action = icon.dataset.action;
        document.querySelectorAll('.desktop-icon').forEach(function (i) { i.classList.remove('selected'); });
        icon.classList.add('selected');

        var config = OS_CONFIG[currentMode];

        if (action === 'freezer') {
            showErrorPopup('"Sabotage actif, Kakarot ! 😈"');
        } else if (action === 'repair') {
            if (config.canRepair) {
                playDing();
                showDialogue('✅ Kamehameha Repair réussi ! 💪');
            } else {
                showErrorPopup('"Tu croyais pouvoir réparer ça, Kakarot ?"');
                showDialogue('🚫 Réparation bloquée ! 😈');
            }
        } else if (action === 'mycomputer') {
            playDing();
            showDialogue(config.isStable ? '💻 Ordinateur opérationnel !' : '💻 Ordi gelé... 🥶');
        } else if (action === 'trash') {
            playDing();
            showDialogue(config.isStable ? '🗑️ Corbeille OK !' : '🗑️ Corbeille pleine...');
        }
    });

    icon.addEventListener('click', function () {
        document.querySelectorAll('.desktop-icon').forEach(function (i) { i.classList.remove('selected'); });
        icon.classList.add('selected');
    });
});

// ================================
// === SHUTDOWN ===
// ================================

function showShutdown() {
    shutdownScreen.classList.remove('hidden');
    playShutdown();
    if (!OS_CONFIG[currentMode].isStable) playError();
}

shutdownScreen.addEventListener('click', function () {
    shutdownScreen.classList.add('hidden');
    if (currentMode === 'win8') playUnlock();
    else playDing();
});

// ================================
// === LOGS ===
// ================================

console.log('🐉 Windows 95/98/XP/Vista/7/8/10/11 – Sabotage Mode');
console.log('🔊 Audio Unlock: activé au premier clic');
console.log('💚 Win7 = Sauveur | 🔲 Win8 = Interface bizarre | 🔵 Win10 = Freezer infiltré | ⭐ Win11 = Forme Parfaite');
