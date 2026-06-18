/* Service Worker Registration */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('✓ Service Worker 등록됨:', registration);
            })
            .catch(error => {
                console.log('Service Worker 등록 실패:', error);
            });
    });
}

/* PWA Install Prompt */
let deferredPrompt;

window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;

    // 설치 버튼 표시 (선택적)
    // showInstallPrompt();
});

window.addEventListener('appinstalled', () => {
    console.log('✓ 앱이 설치되었습니다!');
    deferredPrompt = null;
});

function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(choice => {
            if (choice.outcome === 'accepted') {
                console.log('✓ 사용자가 앱 설치를 승인했습니다');
            } else {
                console.log('사용자가 앱 설치를 거부했습니다');
            }
            deferredPrompt = null;
        });
    }
}

/* Theme Toggle */
const themeToggle = document.querySelector('.theme-toggle');
const html = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* Terminal Animation */
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = [
    'claude "KOSPI 정배열 스크리너 만들어줘"',
    'claude "네이버 블로그 SEO 분석기 만들어줘"',
    'claude "앱에 차트 추가해줘"'
];

const resultMessage = '✓ 앱 빌드 완료 — 0 errors, 0 warnings';
let currentCommandIndex = 0;

async function typeCommand(command) {
    terminalInput.textContent = '';

    for (let i = 0; i < command.length; i++) {
        terminalInput.textContent += command[i];
        await new Promise(resolve => setTimeout(resolve, 45 + Math.random() * 30));
    }

    return command;
}

async function deleteCommand(command) {
    while (terminalInput.textContent.length > 0) {
        terminalInput.textContent = terminalInput.textContent.slice(0, -1);
        await new Promise(resolve => setTimeout(resolve, 30));
    }
}

async function runTerminalAnimation() {
    await new Promise(resolve => setTimeout(resolve, 1000));

    while (true) {
        const command = commands[currentCommandIndex];

        await typeCommand(command);
        await new Promise(resolve => setTimeout(resolve, 500));

        terminalOutput.textContent = resultMessage;
        await new Promise(resolve => setTimeout(resolve, 2000));

        terminalOutput.textContent = '';
        await deleteCommand(command);
        await new Promise(resolve => setTimeout(resolve, 300));

        currentCommandIndex = (currentCommandIndex + 1) % commands.length;
    }
}

// Start terminal animation when page loads
window.addEventListener('load', () => {
    runTerminalAnimation();
});

/* Scroll Animation with IntersectionObserver */
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-up-scroll elements
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-up-scroll class to elements that need scroll animation
    const scrollElements = document.querySelectorAll('.fade-up');

    scrollElements.forEach(element => {
        // Skip hero elements that have animation already
        if (!element.closest('.hero')) {
            element.classList.add('fade-up-scroll');
            element.classList.remove('fade-up');
            observer.observe(element);
        }
    });

    // Project cards scroll animation
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.classList.add('fade-up-scroll');
        observer.observe(card);
    });

    // About section scroll animation
    const aboutText = document.querySelector('.about-text');
    const skills = document.querySelector('.skills');
    if (aboutText) {
        aboutText.classList.add('fade-up-scroll');
        observer.observe(aboutText);
    }
    if (skills) {
        skills.classList.add('fade-up-scroll');
        observer.observe(skills);
    }

    // Section title scroll animation
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.remove('fade-up');
        title.classList.add('fade-up-scroll');
        observer.observe(title);
    });

    // Timeline items scroll animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.classList.remove('fade-up');
        item.classList.add('fade-up-scroll');
        observer.observe(item);
    });

    // Stat cards scroll animation
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.classList.remove('fade-up');
        card.classList.add('fade-up-scroll');
        observer.observe(card);
    });
});

/* Project Card Click Handler */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // 링크 클릭이 아닌 경우에만 모달 열기
        if (!e.target.closest('.project-link')) {
            // Get project data
            const icon = card.querySelector('.project-icon').textContent;
            const title = card.querySelector('h3').textContent;
            const description = card.querySelector('p').textContent;
            const tags = Array.from(card.querySelectorAll('.tag')).map(t => t.textContent);

            // Create modal
            showProjectModal(icon, title, description, tags);
        }
    });
});

/* Project Link Handler */
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const url = link.dataset.url;
        if (url) {
            window.open(url, '_blank');
        }
    });
});

function showProjectModal(icon, title, description, tags) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        background: var(--bg-secondary);
        border: 1px solid var(--color-border);
        border-radius: 12px;
        padding: 2.5rem;
        max-width: 500px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
        animation: slideUp 0.3s ease;
    `;

    const tagsHtml = tags.map(tag =>
        `<span style="display: inline-block; padding: 0.4rem 0.8rem; background: rgba(108, 99, 255, 0.1); color: var(--color-primary); border-radius: 4px; font-size: 0.8rem; font-weight: 600; margin-right: 0.5rem; margin-bottom: 0.5rem;">${tag}</span>`
    ).join('');

    modal.innerHTML = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">${icon}</div>
            <h2 style="margin-bottom: 0.75rem;">${title}</h2>
        </div>
        <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">${description}</p>
        <div style="margin-bottom: 1.5rem;">${tagsHtml}</div>
        <p style="color: var(--color-text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">이 프로젝트는 Claude Code의 도움으로 완성되었습니다. 사용자의 요구사항을 정확히 전달하고, AI의 제안을 검토하며, 필요한 부분을 다시 요청하는 반복 과정을 통해 실제로 동작하는 앱이 완성되었습니다.</p>
        <button onclick="this.closest('.modal-overlay').remove()" style="width: 100%; padding: 0.75rem; background: var(--color-primary); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s ease;">닫기</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
        }
    });

    // Add slide-up animation keyframe
    if (!document.querySelector('style[data-modal]')) {
        const style = document.createElement('style');
        style.setAttribute('data-modal', 'true');
        style.textContent = `
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/* Smooth Scroll for Navigation Links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

/* Add keystroke for modal close */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const overlay = document.querySelector('.modal-overlay');
        if (overlay) {
            overlay.remove();
        }
    }
});

/* Blog Link Handler - 뒤로가기로 돌아올 수 있도록 */
const blogLink = document.getElementById('blog-link');
if (blogLink) {
    blogLink.addEventListener('click', (e) => {
        e.preventDefault();

        // 새 창이 아닌 같은 탭에서 열기 (뒤로가기 가능)
        window.location.href = 'https://blog.naver.com/bill7979';
    });
}
