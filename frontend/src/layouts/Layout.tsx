import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Toaster } from 'sonner';
import Background from '../components/Background';
import CustomCursor from '../components/CustomCursor';

const Layout = () => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const year = new Date().getFullYear();

    React.useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    React.useEffect(() => {
        let timer = 0;
        let tries = 0;

        const go = () => {
            if (location.hash) {
                const node = document.getElementById(location.hash.slice(1));
                if (node) {
                    node.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    return;
                }
                if (tries < 24) {
                    tries += 1;
                    timer = window.setTimeout(go, 50);
                    return;
                }
            }
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        };

        go();
        return () => window.clearTimeout(timer);
    }, [location.pathname, location.hash]);

    React.useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    React.useEffect(() => {
        if (!isMenuOpen) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsMenuOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isMenuOpen]);

    const menuVariants: Variants = {
        closed: { opacity: 0, y: -12, transition: { duration: 0.3, ease: 'easeInOut' } },
        open: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.35, ease: 'easeOut', staggerChildren: 0.06, delayChildren: 0.08 },
        },
    };

    const linkVariants = {
        closed: { opacity: 0, y: 12 },
        open: { opacity: 1, y: 0 },
    };

    const items = [
        { to: '/', label: 'Inicio', active: location.pathname === '/' && location.hash !== '#proyectos' },
        { to: '/#proyectos', label: 'Trabajo', active: location.pathname === '/' && location.hash === '#proyectos' },
        { to: '/about', label: 'Sobre mí', active: location.pathname === '/about' },
        { to: '/contact', label: 'Contacto', active: location.pathname === '/contact' },
    ];

    return (
        <div className="min-h-screen bg-[#05070d] text-slate-100">
            <CustomCursor />
            <Background />

            <Toaster
                position="top-center"
                theme="dark"
                toastOptions={{
                    style: {
                        background: 'rgba(8, 12, 22, 0.88)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#fff',
                        borderRadius: '14px',
                        fontSize: '14px',
                    },
                }}
            />

            <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#05070d]/60 backdrop-blur-xl">
                <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-8" aria-label="Principal">
                    <Link to="/" className="flex items-center gap-2.5">
                        <img src="/nb_logo.svg" alt="" className="h-9 w-9" />
                        <span className="text-lg font-semibold tracking-tight">
                            Nicolas Basilico
                            <span className="text-pink-400" aria-hidden="true">.</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-8 md:flex">
                        {items.map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                aria-current={item.active ? 'page' : undefined}
                                className={`relative text-[13px] font-medium tracking-[0.16em] uppercase transition-colors ${
                                    item.active ? 'text-white' : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {item.label}
                                <span
                                    className={`absolute -bottom-1.5 left-0 h-px bg-gradient-to-r from-pink-300 to-violet-300 transition-all duration-300 ${
                                        item.active ? 'w-full' : 'w-0'
                                    }`}
                                />
                            </Link>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="text-[13px] font-medium tracking-[0.16em] uppercase text-slate-200 md:hidden"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-nav"
                        onClick={() => setIsMenuOpen(true)}
                    >
                        Menú
                    </button>
                </nav>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        id="mobile-nav"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#070b14]/95 px-8 py-8 backdrop-blur-xl"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm tracking-[0.18em] uppercase text-slate-500">Navegación</span>
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen(false)}
                                className="text-[13px] font-medium tracking-[0.16em] uppercase text-slate-200"
                            >
                                Cerrar
                            </button>
                        </div>
                        <div className="flex flex-col gap-6">
                            {items.map((item) => (
                                <motion.div key={item.label} variants={linkVariants}>
                                    <Link
                                        to={item.to}
                                        aria-current={item.active ? 'page' : undefined}
                                        className="text-4xl font-semibold tracking-tight"
                                    >
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-500">© {year} Nicolas Basilico</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="relative z-10 mx-auto min-h-[calc(100vh-9rem)] max-w-6xl px-5 pt-24 md:px-8 md:pt-28"
                >
                    <Outlet />
                </motion.main>
            </AnimatePresence>

            <footer className="relative z-10 border-t border-white/8">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-8">
                    <p>© {year} Nicolas Basilico</p>
                    <p>React · .NET · Hecho con cuidado</p>
                    <div className="flex gap-5">
                        <a
                            href="https://github.com/Nikolaidys73"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-white"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/nicolasbasilico"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-white"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
