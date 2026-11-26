import { motion } from 'framer-motion';
import ProfilePhoto from '../components/ProfilePhoto';

const stack = ['React', 'Vite', '.NET 9', 'C#', 'SQL Server', 'Docker', 'Linux', 'Security+', 'Azure'];

const About = () => {
    return (
        <section className="pb-20 pt-6">
            <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-[11px] font-medium tracking-[0.28em] text-pink-300/80 uppercase">Sobre mí</p>
                    <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-7xl">
                        Hola,
                        <span className="mt-1 block font-serif font-normal italic text-transparent bg-gradient-to-r from-pink-200 to-violet-300 bg-clip-text">
                            soy Nicolas.
                        </span>
                    </h1>
                    <div className="relative mt-8 w-52 max-w-full">
                        <div className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-pink-400/30 to-violet-400/20 blur-xl" />
                        <div className="relative aspect-square overflow-hidden rounded-[1.4rem] border border-white/10">
                            <ProfilePhoto className="h-full w-full object-cover" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="space-y-8 pt-2 md:pt-16"
                >
                    <div className="space-y-5 text-lg leading-relaxed text-slate-300">
                        <p>Tengo 42 años y no dejo de aprender. La tecnología, para mí, es oficio y curiosidad al mismo tiempo.</p>
                        <p>
                            El camino no fue solo desarrollo web. También profundicé en
                            <span className="text-pink-200"> administración de sistemas</span> y
                            <span className="text-violet-200"> ciberseguridad</span>.
                        </p>
                        <p>
                            Un buen desarrollador entiende dónde corre su código. Esa mirada me permite construir con
                            <span className="text-white"> .NET y React</span> piezas que se ven bien y, además, son sólidas.
                        </p>
                    </div>

                    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-md md:p-8">
                        <h2 className="text-[11px] font-medium tracking-[0.28em] text-slate-500 uppercase">Arsenal</h2>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {stack.map((tech) => (
                                <li
                                    key={tech}
                                    className="rounded-full border border-white/10 bg-black/25 px-3.5 py-1.5 text-sm text-slate-200"
                                >
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
