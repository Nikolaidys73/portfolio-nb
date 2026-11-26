import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';

const Contact = () => {
    return (
        <section className="pb-20 pt-6">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-3xl text-center"
            >
                <p className="text-[11px] font-medium tracking-[0.28em] text-pink-300/80 uppercase">Contacto</p>
                <h1 className="mt-3 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] font-semibold tracking-tight">
                    Me gustaría
                    <span className="block font-serif font-normal italic text-transparent bg-gradient-to-r from-pink-200 via-fuchsia-100 to-violet-300 bg-clip-text">
                        conocerte más.
                    </span>
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-400">
                    Si tienes una idea o quieres colaborar, estoy listo para escucharla.
                </p>
            </motion.div>

            <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
                <motion.a
                    href="https://www.linkedin.com/in/nicolasbasilico"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#7fb3d5]/50"
                >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0a66c2] text-white">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                    </span>
                    <span>
                        <span className="block text-[11px] tracking-[0.18em] text-slate-500 uppercase">LinkedIn</span>
                        <span className="text-sm text-white">/in/nicolasbasilico</span>
                    </span>
                </motion.a>

                <motion.a
                    href="mailto:nicolasbasilico@gmail.com"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 }}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-pink-300/40"
                >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-pink-500 text-white">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </span>
                    <span className="min-w-0">
                        <span className="block text-[11px] tracking-[0.18em] text-slate-500 uppercase">Email</span>
                        <span className="block truncate text-sm text-white">nicolasbasilico@gmail.com</span>
                    </span>
                </motion.a>
            </div>

            <div className="mx-auto mt-12 max-w-xl">
                <p className="mb-5 text-center text-sm text-slate-500">O escríbeme desde aquí</p>
                <ContactForm />
            </div>
        </section>
    );
};

export default Contact;
