import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import ProfilePhoto from './ProfilePhoto';

const Hero = () => {
    return (
        <section className="flex min-h-[calc(100vh-8rem)] flex-col justify-center pb-16">
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mb-8 flex items-center gap-4"
            >
                <div className="h-14 w-14 overflow-hidden rounded-full border border-white/15 shadow-[0_0_0_4px_rgba(244,114,182,0.08)]">
                    <ProfilePhoto className="h-full w-full object-cover" />
                </div>
                <div>
                    <p className="text-sm font-medium tracking-[0.22em] text-pink-200/90 uppercase">Nicolas Andres Basilico</p>
                    <p className="mt-1 text-xs tracking-[0.16em] text-slate-500 uppercase">Full stack developer</p>
                </div>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
                className="max-w-4xl text-[clamp(2.7rem,7vw,5.35rem)] leading-[0.96] font-semibold tracking-[-0.035em]"
            >
                Creando
                <span className="mt-1 block font-serif text-[1.05em] font-normal italic bg-gradient-to-r from-pink-200 via-fuchsia-100 to-violet-300 bg-clip-text text-transparent">
                    experiencias
                </span>
                digitales
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-8 max-w-xl text-lg leading-relaxed text-slate-400"
            >
                Construyo experiencias web con React y .NET. Rendimiento, estética e interacción,
                con la misma atención en el sistema que las sostiene.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="mt-10 flex flex-wrap items-center gap-4"
            >
                <MagneticButton>
                    <Link
                        to="/contact"
                        className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-wide text-slate-950 transition-transform hover:scale-[1.02]"
                    >
                        Iniciar proyecto
                    </Link>
                </MagneticButton>
                <Link
                    to="/#proyectos"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-pink-300/50 hover:text-white"
                >
                    Ver trabajo
                    <span aria-hidden="true">→</span>
                </Link>
            </motion.div>

            <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-500"
            >
                <li>React y .NET</li>
                <li>Sistemas y seguridad</li>
                <li>Argentina</li>
            </motion.ul>
        </section>
    );
};

export default Hero;
