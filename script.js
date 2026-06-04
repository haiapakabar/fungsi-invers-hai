// --- A. DETEKSI HALAMAN AKTIF SAAT DI-SCROLL (ScrollSpy) ---
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function scrollSpy() {
    let currentSectionId = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // Memicu pergantian status saat 30% section masuk layar
        if (window.scrollY >= sectionTop - window.innerHeight * 0.3) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", scrollSpy);

// --- B. CUSTOM CURSOR GLOW EFFECT ---
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, label').forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.background = 'rgba(162, 155, 254, 0.6)';
    });
    elem.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.background = 'rgba(162, 155, 254, 0.3)';
    });
});

// --- C. BACKGROUND PARTICLES GENERATOR ---
const particlesContainer = document.getElementById('particles');
if (particlesContainer && window.innerWidth > 768) {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 15 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
        particlesContainer.appendChild(particle);
    }
}

// --- D. SCROLL PROGRESS BAR ---
window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("myBar").style.width = scrolled + "%";

    const backToTopBtn = document.getElementById('backToTop');
    if (winScroll > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
    revealSections();
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- E. SCROLL REVEAL ANIMATION ---
function revealSections() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            reveal.classList.add('active');
        }
    });
}
window.addEventListener('load', () => {
    revealSections();
    animateCounters();
});

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 100;
        const updateCount = () => {
            const count = +counter.innerText;
            const inc = Math.ceil(target / speed);
            if (count < target) {
                counter.innerText = count + inc;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// --- F. MOBILE NAVIGATION CONTROL (Sangat Penting untuk HP) ---
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Otomatis menutup menu setelah link diklik di HP agar tidak menutupi layar
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// --- G. KUIS INTERAKTIF ---
const correctAnswers = { q1: 'A', q2: 'A', q3: 'C' };

function checkAnswers() {
    const form = document.getElementById('quizForm');
    let score = 0;
    let totalQuestions = 3;

    document.querySelectorAll('.option-label').forEach(label => {
        label.classList.remove('correct', 'wrong');
    });

    for (let i = 1; i <= totalQuestions; i++) {
        const questionName = `q${i}`;
        const selectedOption = form.elements[questionName].value;
        const correctAnswer = correctAnswers[questionName];

        if (selectedOption) {
            const labels = form.elements[questionName];
            let currentLabels = labels.length ? Array.from(labels).map(radio => radio.parentElement) : [labels.parentElement];

            currentLabels.forEach(label => {
                const inputInside = label.querySelector('input');
                if (inputInside.value === correctAnswer) {
                    label.classList.add('correct');
                }
                if (inputInside.checked && inputInside.value !== correctAnswer) {
                    label.classList.add('wrong');
                }
            });

            if (selectedOption === correctAnswer) {
                score++;
            }
        }
    }

    const resultBox = document.getElementById('resultBox');
    const scoreText = document.getElementById('scoreText');
    const motivationText = document.getElementById('motivationText');

    resultBox.style.display = 'block';
    scoreText.innerText = `${score} / ${totalQuestions}`;

    if (score === totalQuestions) {
        motivationText.innerHTML = "🎉 Luar Biasa! Kamu jenius Matematika, semua jawaban benar!";
        motivationText.style.color = "#27ae60";
    } else if (score >= 1) {
        motivationText.innerHTML = "👍 Cukup Baik! Sudah paham konsep dasarnya, yuk pelajari lagi pembahasan di atas.";
        motivationText.style.color = "#2980b9";
    } else {
        motivationText.innerHTML = "💪 Jangan Menyerah! Matematika itu soal latihan. Yuk baca ulang materi lalu coba lagi.";
        motivationText.style.color = "#e74c3c";
    }

    resultBox.scrollIntoView({ behavior: 'smooth' });
}

function resetQuiz() {
    const form = document.getElementById('quizForm');
    form.reset();
    document.querySelectorAll('.option-label').forEach(label => {
        label.classList.remove('correct', 'wrong');
    });
    document.getElementById('resultBox').style.display = 'none';
}