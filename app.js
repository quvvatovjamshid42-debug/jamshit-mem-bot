document.getElementById('year').textContent = new Date().getFullYear();

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// Rasm yuklash + saqlash
const profileImg = document.getElementById('profileImg');
const profileFallback = document.getElementById('profileFallback');
const uploadPhoto = document.getElementById('uploadPhoto');

function showImage(src) {
    profileImg.src = src;
    profileImg.classList.remove('is-broken');
    profileFallback.classList.remove('show');
}

profileImg.addEventListener('error', () => {
    profileImg.classList.add('is-broken');
    profileFallback.classList.add('show');
});

const savedPhoto = localStorage.getItem('vortex_profile_photo');
if (savedPhoto) showImage(savedPhoto);

uploadPhoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        showImage(reader.result);
        try { localStorage.setItem('vortex_profile_photo', reader.result); } catch {}
        showToast('Rasm qo‘yildi');
    };
    reader.readAsDataURL(file);
});

// Typing
const words = ['Dasturchiman', 'aiogram Dev', 'Vortex Play'];
let wi = 0, ci = 0, del = false;
const typingEl = document.getElementById('typingText');
function typeEffect() {
    const word = words[wi];
    typingEl.textContent = del ? word.slice(0, --ci) : word.slice(0, ++ci);
    let speed = del ? 60 : 120;
    if (!del && ci === word.length) { speed = 1400; del = true; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; speed = 350; }
    setTimeout(typeEffect, speed);
}
typeEffect();

// Tema va menyu
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    themeBtn.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
});

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navLinks.classList.remove('active')));

// Filtr
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
function applyFilter(filter) {
    filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
    projectCards.forEach((c) => c.classList.toggle('hide', filter !== 'all' && c.dataset.category !== filter));
}
filterBtns.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
document.querySelectorAll('[data-filter-go]').forEach((a) => a.addEventListener('click', () => applyFilter(a.dataset.filterGo)));

// Modal
const projectsData = {
    bots: { title: 'Telegram Botlar', desc: 'PyCharm + aiogram + GitHub.', items: ['Router, CommandStart', 'Demo day & AI bot'], link: 'https://github.com/' },
    dls: { title: 'DLS Database & AI Scout', desc: 'DLS 16–25 kartalar qidiruvi.', items: ['HTML/CSS/JS', 'Statistika'], link: 'https://github.com/' },
    loadping: { title: 'LoadPing', desc: 'Logistika va xarita prototipi.', items: ['Leaflet', 'WorldCam'], link: 'https://github.com/' },
    jarvis: { title: 'Jarvis AI', desc: 'Gemini API + TTS.', items: ['Ovozli javob', 'Waveform'], link: 'https://github.com/' }
};

const modal = document.getElementById('infoModal');
const modalPreview = document.getElementById('modalPreview');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalList = document.getElementById('modalList');
const modalLink = document.getElementById('modalLink');
const copyModalLinkBtn = document.getElementById('copyModalLinkBtn');

document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const d = projectsData[btn.dataset.project];
        if (!d) return;
        modalPreview.hidden = true;
        modalPreview.innerHTML = '';
        modalTitle.textContent = d.title;
        modalDesc.textContent = d.desc;
        modalList.innerHTML = d.items.map((i) => `<li>${i}</li>`).join('');
        modalLink.href = d.link;
        modalLink.style.display = 'inline-flex';
        copyModalLinkBtn.style.display = 'inline-flex';
        modal.classList.add('show');
    });
});

document.getElementById('openProfileModal').addEventListener('click', () => {
    modalTitle.textContent = 'VortexDev';
    modalDesc.textContent = profileImg.classList.contains('is-broken') ? 'Rasm yuklanmagan' : 'Profil rasmi';
    modalList.innerHTML = '';
    if (!profileImg.classList.contains('is-broken')) {
        modalPreview.innerHTML = `<img src="${profileImg.src}" alt="Profil rasmi">`;
        modalPreview.hidden = false;
    } else {
        modalPreview.hidden = true;
    }
    modalLink.style.display = 'none';
    copyModalLinkBtn.style.display = 'none';
    modal.classList.add('show');
});

document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('show'); });

// Xabar & Nusxalash
document.getElementById('quickForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('quickMsg');
    input.value = '';
    showToast('Xabar saqlandi');
});

async function copyText(text, msg) {
    try { await navigator.clipboard.writeText(text); showToast(msg); }
    catch { showToast('Nusxalanmadi'); }
}

copyModalLinkBtn.addEventListener('click', () => copyText(modalLink.href, 'Link nusxalandi'));
document.getElementById('copyContactBtn').addEventListener('click', () => copyText(location.href, 'Havola nusxalandi'));
