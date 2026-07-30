/**
 * ========================================
 * MINHAS FÉRIAS EM 3 MINUTOS - VLOG
 * Script principal com todas as funcionalidades
 * COM DROPDOWN SOCIAL E PERFIS DOS INTEGRANTES
 * CARDS SIMPLIFICADOS
 * ========================================
 */

// ========================================
// 1. LOADER
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hide');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }, 800);
    }
});

// ========================================
// 2. MENU MOBILE (Hamburger)
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#header') && navMenu.classList.contains('open')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// ========================================
// 3. HEADER - FIXO
// ========================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    header.style.transform = 'translateY(0)';
});

// ========================================
// 4. SEÇÃO ATIVA NO MENU
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

const observerOptions = {
    threshold: 0.3,
    rootMargin: '-10% 0px -10% 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ========================================
// 5. BOTÃO VOLTAR AO TOPO
// ========================================
const btnTopo = document.getElementById('btnTopo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
        btnTopo.classList.add('show');
    } else {
        btnTopo.classList.remove('show');
    }
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// 6. SCROLL COM ANIMAÇÃO SUAVE
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();

            if (navMenu.classList.contains('open')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }

            const headerHeight = header.offsetHeight;
            const targetRect = target.getBoundingClientRect();
            const targetTop = targetRect.top + window.pageYOffset;
            const windowHeight = window.innerHeight;
            const targetHeight = targetRect.height;

            let offsetPosition = targetTop - (windowHeight / 2) + (targetHeight / 2) - (headerHeight / 2);

            if (targetId === '#hero') {
                offsetPosition = 0;
            }

            const startPosition = window.pageYOffset;
            const distance = offsetPosition - startPosition;
            const duration = 1200;
            let startTime = null;

            function easeInOutCubic(t) {
                return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            }

            function animationScroll(currentTime) {
                if (startTime === null) {
                    startTime = currentTime;
                }

                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);
                const ease = easeInOutCubic(progress);
                const currentPosition = startPosition + (distance * ease);

                window.scrollTo(0, currentPosition);

                if (progress < 1) {
                    requestAnimationFrame(animationScroll);
                }
            }

            requestAnimationFrame(animationScroll);

            if (history.pushState) {
                history.pushState(null, null, targetId);
            }
        }
    });
});

// ========================================
// 7. LIGHTBOX
// ========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxCaption = document.getElementById('lightboxCaption');

const galeriaImagens = [
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 15.18.22 (1).jpeg',
        alt: 'Praia paradisíaca com prédios ao fundo',
        autor: 'Matheus Militino'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 14.02.06 (1).jpeg',
        alt: 'Vista mar e montanhas com céu azul',
        autor: 'Marcelo Kneip'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 14.02.58.jpeg',
        alt: 'Vista mar com passeio a barco',
        autor: 'Fernando Dantas'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 11.34.54.jpeg',
        alt: 'Cozinhando bolo com o avô',
        autor: 'Isadora Comerge'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 15.18.37.jpeg',
        alt: 'Figurinhas da copa do mundo',
        autor: 'Matheus Militino'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 14.02.06.jpeg',
        alt: 'Eventos de carros antigos com pessoas ao redor',
        autor: 'Marcelo Kneip'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 14.02.58 (1).jpeg',
        alt: 'Praia agitada com ondas e céu limpo',
        autor: 'Fernando Dantas'
    },
    {
        url: 'assets/WhatsApp Image 2026-07-30 at 11.34.54 (1).jpeg',
        alt: 'Pôr do sol ao lado do avô',
        autor: 'Isadora Comerge'
    }
];

const galeriaGrid = document.getElementById('galeriaGrid');

if (galeriaGrid) {
    galeriaImagens.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'galeria-item';
        item.setAttribute('data-index', index);
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `Abrir imagem: ${img.alt}`);

        item.innerHTML = `
            <img src="${img.url}" alt="${img.alt}" loading="lazy" />
            <div class="overlay">
                <span>📸 ${img.autor}</span>
                <span style="font-size: 0.7rem; opacity: 0.7;">Clique para ampliar</span>
            </div>
        `;

        item.addEventListener('click', () => {
            openLightbox(img.url, img.alt, img.autor);
        });

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(img.url, img.alt, img.autor);
            }
        });

        galeriaGrid.appendChild(item);
    });
}

function openLightbox(src, alt, autor) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Imagem ampliada';
    lightboxCaption.textContent = autor ? `📸 ${autor} — ${alt}` : alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightbox.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
        if (!lightbox.classList.contains('open')) {
            lightboxImg.src = '';
            lightboxCaption.textContent = '';
        }
    }, 350);
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// ========================================
// 8. DARK MODE
// ========================================
const themeBtn = document.getElementById('themeBtn');

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';

    themeBtn.style.transform = 'scale(1.3)';
    setTimeout(() => {
        themeBtn.style.transform = 'scale(1)';
    }, 200);
});

// ========================================
// 9. ANIMAÇÕES COM INTERSECTION OBSERVER
// ========================================
const animateElements = document.querySelectorAll(
    '.sobre-card, .integrante-card-simple, .galeria-item'
);

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    animationObserver.observe(el);
});

// ========================================
// 10. LAZY LOADING
// ========================================
document.querySelectorAll('img[data-src]').forEach(img => {
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                lazyObserver.unobserve(img);
            }
        });
    });
    lazyObserver.observe(img);
});

// ========================================
/// ========================================
// 11. CARREGAMENTO DO VÍDEO (CORRIGIDO)
// ========================================
const videoWrapper = document.querySelector('.video-wrapper');
if (videoWrapper) {
    const iframe = videoWrapper.querySelector('iframe');
    if (iframe) {
        // Tenta carregar o vídeo
        iframe.addEventListener('load', () => {
            videoWrapper.style.opacity = '1';
        });
        
        // Se o vídeo falhar ao carregar, mostra mensagem amigável
        iframe.addEventListener('error', () => {
            videoWrapper.innerHTML = `
                <div style="
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    background: #1a1a2e;
                    color: white;
                    padding: 20px;
                    text-align: center;
                    border-radius: var(--radius-lg);
                ">
                    <span style="font-size: 4rem; margin-bottom: 16px;">🎬</span>
                    <h3 style="margin-bottom: 8px;">Vídeo indisponível no momento</h3>
                    <p style="opacity: 0.7; max-width: 400px; font-size: 0.9rem;">
                        O vídeo pode estar em processamento ou configurado como privado.
                        <br>
                        <a href="https://www.youtube.com/watch?v=jIzoSz1Vsk0" 
                           target="_blank" 
                           style="display: inline-block; margin-top: 12px; color: #60A5FA; text-decoration: underline;">
                           Assistir no YouTube ↗
                        </a>
                    </p>
                </div>
            `;
            videoWrapper.style.opacity = '1';
        });

        videoWrapper.style.opacity = '0';
        videoWrapper.style.transition = 'opacity 0.5s ease';
        
        // Timeout para garantir que o vídeo aparece mesmo com carregamento lento
        setTimeout(() => {
            videoWrapper.style.opacity = '1';
        }, 1500);
    }
}

// ========================================
// 12. DROPDOWN SOCIAL - ABRIR/FECHAR
// ========================================
const dropdownBtns = document.querySelectorAll('.dropdown-btn');

dropdownBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const wrapper = this.closest('.dropdown-wrapper');
        const isActive = wrapper.classList.contains('active');

        document.querySelectorAll('.dropdown-wrapper.active').forEach(w => {
            if (w !== wrapper) {
                w.classList.remove('active');
            }
        });

        wrapper.classList.toggle('active');

        const expanded = wrapper.classList.contains('active');
        this.setAttribute('aria-expanded', expanded);
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-wrapper')) {
        document.querySelectorAll('.dropdown-wrapper.active').forEach(w => {
            w.classList.remove('active');
            const btn = w.querySelector('.dropdown-btn');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

// ========================================
// 13. DROPDOWN - REDIRECIONAR PARA PERFIS
// ========================================
const perfisIntegrantes = {
    github: {
        matheus: 'https://github.com/mmilitinodasilva-ship-it',
        marcelo: 'https://github.com/mkneipp',
        fernando: 'https://github.com/fdzinnX',
        isadora: 'https://github.com/isadora-sc'
    },
    linkedin: {
        matheus: 'https://www.linkedin.com/in/theu-militino/?skipRedirect=true',
        marcelo: 'https://www.linkedin.com/in/marcelo-kneip-420a73408/',
        fernando:'https://www.linkedin.com/in/fernando-dantas-999220415/',
        isadora: 'https://www.linkedin.com/in/isadora-s-comerge-906b843b1/'
    },
    instagram: {
        matheus: 'https://www.instagram.com/thsx_militino/?utm_source=ig_web_button_share_sheet',
        marcelo: 'https://www.instagram.com/m.kneip_?igsh=aDFweWphNTIwM3Jo',
        fernando: 'https://www.instagram.com/f.dantss/?utm_source=ig_web_button_share_sheet',
        isadora: 'https://www.instagram.com/dora_comerge?igsh=djJydWFwM2J3eGJp'
    }
};

document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        const social = this.getAttribute('data-social');
        const member = this.getAttribute('data-member');

        if (social && member && perfisIntegrantes[social] && perfisIntegrantes[social][member]) {
            const url = perfisIntegrantes[social][member];
            window.open(url, '_blank');
        } else {
            const nome = this.textContent.trim();
            alert(`🔗 Perfil de ${nome} em ${social.charAt(0).toUpperCase() + social.slice(1)} não configurado ainda.\nAdicione o link no arquivo script.js`);
        }

        const wrapper = this.closest('.dropdown-wrapper');
        if (wrapper) {
            wrapper.classList.remove('active');
            const btn = wrapper.querySelector('.dropdown-btn');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ========================================
// 14. ACESSIBILIDADE
// ========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.dropdown-wrapper.active').forEach(w => {
            w.classList.remove('active');
            const btn = w.querySelector('.dropdown-btn');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

// ========================================
// 15. INFORMAÇÕES NO CONSOLE
// ========================================
console.log('🌴 Minhas Férias em 3 Minutos - Vlog');
console.log('👥 Equipe: Matheus Militino, Marcelo Kneip, Fernando Dantas, Isadora Comerge');
console.log('📅 Projeto desenvolvido em 2026');
console.log('✅ Cards dos integrantes simplificados (foto + nome)!');
console.log('✅ Dropdown social com perfis dos integrantes!');