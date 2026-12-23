import { animate, inView, stagger } from "motion"
import {
    createIcons,
    Activity, AlertTriangle, ArrowRight, ArrowRightLeft, Award,
    BadgeCheck, BarChart2, BellRing, Bot, Brain, Briefcase,
    Calendar, CalendarClock, Check, CheckCircle, ChevronDown,
    ClipboardCheck, Cloud, CloudUpload, Code2, Cog,
    Database, Download, ExternalLink, Eye, EyeOff,
    FileBarChart, FileSpreadsheet, Filter, Gauge, GitBranch,
    GraduationCap, Headphones, KeyRound, Landmark, Layers, LockKeyhole,
    Mail, MapPin, Menu, MessageCircle, Monitor,
    Phone, PhoneCall, PieChart, Plug, Puzzle,
    Quote, Radar, RadioTower, RefreshCw, Repeat2, Rocket,
    ScanEye, SearchX, Send, Settings2, Shield, ShieldCheck,
    Sigma, Siren, Smartphone, Target, Terminal, Timer,
    TrendingDown, TrendingUp, Trophy,
    User, UserCheck, UserCog, Users,
    Workflow, Wrench, X, Zap
} from "lucide"

document.addEventListener('DOMContentLoaded', () => {
    // ── Lucide Icons (tree-shake: solo los 75 iconos que usamos, no los 1500) ──
    createIcons({
        icons: {
            Activity, AlertTriangle, ArrowRight, ArrowRightLeft, Award,
            BadgeCheck, BarChart2, BellRing, Bot, Brain, Briefcase,
            Calendar, CalendarClock, Check, CheckCircle, ChevronDown,
            ClipboardCheck, Cloud, CloudUpload, Code2, Cog,
            Database, Download, ExternalLink, Eye, EyeOff,
            FileBarChart, FileSpreadsheet, Filter, Gauge, GitBranch,
            GraduationCap, Headphones, KeyRound, Landmark, Layers, LockKeyhole,
            Mail, MapPin, Menu, MessageCircle, Monitor,
            Phone, PhoneCall, PieChart, Plug, Puzzle,
            Quote, Radar, RadioTower, RefreshCw, Repeat2, Rocket,
            ScanEye, SearchX, Send, Settings2, Shield, ShieldCheck,
            Sigma, Siren, Smartphone, Target, Terminal, Timer,
            TrendingDown, TrendingUp, Trophy,
            User, UserCheck, UserCog, Users,
            Workflow, Wrench, X, Zap
        }
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Medición de los puntos de contacto ──
    // Entrega el evento a la herramienta de analítica que esté puesta en la página
    // (GA4, Plausible o Umami). Mientras no haya ninguna no hace nada: no se manda
    // información a ningún lado y la página funciona igual.
    const rastrear = (evento, datos = {}) => {
        try {
            if (typeof window.gtag === 'function') window.gtag('event', evento, datos);
            if (typeof window.plausible === 'function') window.plausible(evento, { props: datos });
            if (window.umami && typeof window.umami.track === 'function') window.umami.track(evento, datos);
        } catch (e) { /* medir nunca debe romper la página */ }
    };
    // Disponible para los scripts sueltos de contacto.html y portafolio.html
    window.rastrear = rastrear;

    const paginaActual = location.pathname === '/' || location.pathname.endsWith('/index.html')
        ? 'inicio'
        : location.pathname.replace(/^\//, '').replace(/\.html$/, '');

    // Un solo listener para todos los enlaces de contacto. Va sobre el documento
    // para que también cuente los que aparecen después, como el WhatsApp que se
    // muestra al enviar el formulario.
    document.addEventListener('click', (evento) => {
        const enlace = evento.target.closest('a[href]');
        if (!enlace) return;
        const destino = enlace.getAttribute('href') || '';

        if (destino.includes('wa.me')) {
            rastrear('whatsapp_clic', {
                desde: paginaActual,
                ubicacion: enlace.classList.contains('whatsapp-animated') ? 'boton_flotante' : 'enlace_en_texto'
            });
        } else if (destino.includes('/brochure/')) {
            rastrear('brochure_descarga', { desde: paginaActual });
        } else if (destino.startsWith('mailto:')) {
            rastrear('correo_clic', { desde: paginaActual });
        }
    });

    // Calculadora de ROI: se registra una sola vez por visita, no en cada movimiento
    const roiFormMedicion = document.getElementById('roi-form');
    if (roiFormMedicion) {
        let yaRegistrada = false;
        roiFormMedicion.addEventListener('input', () => {
            if (yaRegistrada) return;
            yaRegistrada = true;
            rastrear('calculadora_usada', { desde: paginaActual });
        });

        // Al irse a contacto desde la calculadora, guarda con qué números se fue:
        // dice qué tan grande es el problema del visitante antes de que escriba.
        const roiCtaMedicion = document.getElementById('roi-cta');
        if (roiCtaMedicion) {
            roiCtaMedicion.addEventListener('click', () => {
                const valor = (id) => {
                    const n = Number(document.getElementById(id)?.value);
                    return Number.isFinite(n) ? n : null;
                };
                rastrear('calculadora_cta', {
                    personas: valor('roi-personas'),
                    horas_mes: valor('roi-horas'),
                    costo_hora: valor('roi-costo')
                });
            });
        }
    }

    // ── Mobile Menu ──
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', String(!isOpen));

            if (!isOpen && !prefersReducedMotion) {
                animate(
                    mobileMenu.querySelectorAll('li'),
                    { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0)'] },
                    { delay: stagger(0.05), duration: 0.3 }
                );
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ── Scroll Reveal Animations (Enhanced) ──
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    } else {
        document.querySelectorAll('.reveal').forEach(el => {
            inView(el, () => {
                el.classList.add('active');

                // Stagger-animate grid children with enhanced easing
                const grid = el.querySelector('.grid');
                if (grid && grid.children.length > 1) {
                    animate(
                        grid.children,
                        { opacity: [0, 1], transform: ['translateY(30px) scale(0.95)', 'translateY(0) scale(1)'] },
                        { delay: stagger(0.1), duration: 0.7, easing: [0.22, 1, 0.36, 1] }
                    );
                }

                // Animate section headers with a subtle slide
                const sectionTitle = el.querySelector('h3, h2');
                if (sectionTitle && !grid) {
                    animate(
                        sectionTitle,
                        { opacity: [0, 1], transform: ['translateY(15px)', 'translateY(0)'] },
                        { duration: 0.8, easing: [0.22, 1, 0.36, 1] }
                    );
                }
            }, { amount: 0.15 });
        });
    }

    // ── Hero Counter Animation (all counters on page) ──
    document.querySelectorAll('.hero-counter').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        if (!target) return;

        inView(el, () => {
            const duration = 2000;
            const start = performance.now();
            const prefix = el.getAttribute('data-prefix') || '';
            const suffix = el.getAttribute('data-suffix') || '';
            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = prefix + Math.floor(eased * target).toLocaleString() + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        }, { amount: 0.5 });
    });

    // ── Service Cards: Animated icon entrance ──
    if (!prefersReducedMotion) {
        document.querySelectorAll('.service-card').forEach(card => {
            inView(card, () => {
                const icon = card.querySelector('.icon-hover-rotate');
                if (icon) {
                    animate(icon,
                        { transform: ['scale(0) rotate(-90deg)', 'scale(1) rotate(0deg)'] },
                        { duration: 0.6, easing: [0.22, 1, 0.36, 1] }
                    );
                }
            }, { amount: 0.3 });
        });
    }

    // ── Testimonial Cards: Staggered slide-in ──
    if (!prefersReducedMotion) {
        const testimonialGrid = document.querySelector('[data-testimonials]');
        if (testimonialGrid) {
            inView(testimonialGrid, () => {
                const cards = testimonialGrid.children;
                animate(
                    cards,
                    { opacity: [0, 1], transform: ['translateX(-40px) scale(0.95)', 'translateX(0) scale(1)'] },
                    { delay: stagger(0.15), duration: 0.8, easing: [0.22, 1, 0.36, 1] }
                );
            }, { amount: 0.1 });
        }
    }

    // ── CTA Steps: Sequential entrance ──
    if (!prefersReducedMotion) {
        const stepsGrid = document.querySelector('[data-steps]');
        if (stepsGrid) {
            inView(stepsGrid, () => {
                const steps = stepsGrid.children;
                animate(
                    steps,
                    { opacity: [0, 1], transform: ['translateY(40px) scale(0.9)', 'translateY(0) scale(1)'] },
                    { delay: stagger(0.2), duration: 0.8, easing: [0.22, 1, 0.36, 1] }
                );
                // Animate step numbers after cards appear
                setTimeout(() => {
                    stepsGrid.querySelectorAll('.step-number').forEach((num, i) => {
                        setTimeout(() => {
                            num.classList.add('animate');
                            animate(num,
                                { transform: ['scale(0.5)', 'scale(1.15)', 'scale(1)'] },
                                { duration: 0.5, easing: 'ease-out' }
                            );
                        }, i * 200);
                    });
                }, 600);
            }, { amount: 0.2 });
        }
    }

    // ── Value Proposition Cards: Count-up numbers ──
    if (!prefersReducedMotion) {
        document.querySelectorAll('[data-count-target]').forEach(el => {
            inView(el, () => {
                const target = parseInt(el.getAttribute('data-count-target'));
                const suffix = el.getAttribute('data-count-suffix') || '';
                const duration = 1500;
                const start = performance.now();
                const step = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target) + suffix;
                    if (progress < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            }, { amount: 0.5 });
        });
    }

    // ── Parallax effect on hero background elements ──
    // ── Pausar las animaciones de las secciones que no están en pantalla ──
    // Solo marca lo que sale del viewport: si el observer nunca corre, las
    // animaciones se quedan como estaban en vez de congelarse todas.
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach(e => {
                e.target.classList.toggle('fuera-de-pantalla', !e.isIntersecting);
            });
        }, { rootMargin: '150px 0px' }); // se reanudan justo antes de entrar

        document.querySelectorAll('section, header, footer')
                .forEach(b => observador.observe(b));
    }

    // ── Calculadora: costo anual del reporteo manual ──
    const roiForm = document.getElementById('roi-form');
    if (roiForm) {
        // 90 %: la reducción de tiempo de reporteo lograda con Vozmia.
        const FACTOR_AHORRO = 0.9;
        const MESES = 12;

        const campos = {
            personas: document.getElementById('roi-personas'),
            horas: document.getElementById('roi-horas'),
            costo: document.getElementById('roi-costo')
        };
        const salidas = {
            personas: document.getElementById('roi-personas-val'),
            horas: document.getElementById('roi-horas-val'),
            costo: document.getElementById('roi-costo-val'),
            costoAnual: document.getElementById('roi-costo-anual'),
            horasAnual: document.getElementById('roi-horas-anual'),
            ahorro: document.getElementById('roi-ahorro'),
            horasLibres: document.getElementById('roi-horas-libres')
        };

        const quetzales = new Intl.NumberFormat('es-GT', {
            style: 'currency', currency: 'GTQ',
            minimumFractionDigits: 0, maximumFractionDigits: 0
        });
        const numero = new Intl.NumberFormat('es-GT', { maximumFractionDigits: 0 });

        // Pinta la porción rellena del track (Chrome/Safari no lo hacen solos)
        const pintarTrack = (input) => {
            const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
            input.style.setProperty('--roi-fill', `${pct}%`);
        };

        const recalcular = () => {
            const personas = Number(campos.personas.value);
            const horasMes = Number(campos.horas.value);
            const costoHora = Number(campos.costo.value);

            const horasAnuales = personas * horasMes * MESES;
            const costoAnual = horasAnuales * costoHora;
            const horasRecuperables = Math.round(horasAnuales * FACTOR_AHORRO);
            const ahorroAnual = Math.round(costoAnual * FACTOR_AHORRO);

            salidas.personas.textContent = personas;
            salidas.horas.textContent = horasMes;
            salidas.costo.textContent = quetzales.format(costoHora);

            salidas.costoAnual.textContent = quetzales.format(costoAnual);
            salidas.horasAnual.textContent = `${numero.format(horasAnuales)} horas de su equipo`;
            salidas.ahorro.textContent = quetzales.format(ahorroAnual);
            salidas.horasLibres.textContent = `${numero.format(horasRecuperables)} horas para trabajo que sí decide`;
        };

        Object.values(campos).forEach(input => {
            pintarTrack(input);
            input.addEventListener('input', () => {
                pintarTrack(input);
                recalcular();
            });
        });
        recalcular();
    }

    // ── Testimonios: en móvil los 2 últimos se despliegan a pedido ──
    const verMasBtn = document.getElementById('ver-mas-testimonios');
    if (verMasBtn) {
        verMasBtn.addEventListener('click', () => {
            const extras = document.querySelectorAll('.testimonial-extra');
            extras.forEach(el => el.classList.remove('hidden'));
            verMasBtn.setAttribute('aria-expanded', 'true');
            verMasBtn.remove();

            if (!prefersReducedMotion) {
                animate(
                    extras,
                    { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] },
                    { delay: stagger(0.1), duration: 0.5, easing: [0.22, 1, 0.36, 1] }
                );
            }
        });
    }

    // ── Scroll único: parallax + navbar + botón flotante de WhatsApp ──
    const parallaxSlow = document.querySelectorAll('.parallax-slow');
    const parallaxFast = document.querySelectorAll('.parallax-fast');
    const navbar = document.querySelector('nav');
    const whatsapp = document.querySelector('.whatsapp-animated');

    let lastY = 0;
    let ticking = false;
    let navHidden = false;

    const onScroll = () => {
        const y = window.scrollY;

        if (!prefersReducedMotion) {
            parallaxSlow.forEach(el => { el.style.transform = `translateY(${y * 0.15}px)`; });
            parallaxFast.forEach(el => { el.style.transform = `translateY(${y * 0.3}px)`; });

            if (navbar) {
                if (y > 300 && y > lastY + 5 && !navHidden) {
                    animate(navbar, { transform: 'translateY(-100%)' }, { duration: 0.3, easing: 'ease-in' });
                    navHidden = true;
                } else if ((y < lastY - 5 || y <= 100) && navHidden) {
                    animate(navbar, { transform: 'translateY(0)' }, { duration: 0.25, easing: 'ease-out' });
                    navHidden = false;
                }
            }
        }

        if (whatsapp) whatsapp.classList.toggle('is-visible', y > 400);

        lastY = y;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    onScroll();
});
