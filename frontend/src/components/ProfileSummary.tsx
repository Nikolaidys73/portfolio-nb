import { motion } from 'framer-motion';
import ProfilePhoto from './ProfilePhoto';

const areas = ['Full Stack Development', 'SysAdmin y DevOps', 'Ciberseguridad', 'Arquitectura de software'];

const ProfileSummary = () => {
    return (
        <section className="py-8 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-md md:p-10"
            >
                <div className="grid items-start gap-10 lg:grid-cols-[1.45fr_0.8fr]">
                    <div>
                        <p className="text-[11px] font-medium tracking-[0.28em] text-pink-300/80 uppercase">Perfil</p>
                        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
                            Código, sistemas y la curiosidad de seguir aprendiendo.
                        </h2>
                        <div className="mt-8 flex items-center gap-4">
                            <div className="h-16 w-16 overflow-hidden rounded-2xl border border-white/10">
                                <ProfilePhoto className="h-full w-full object-cover" />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="rounded-full border border-pink-400/25 bg-pink-400/10 px-3 py-1 text-xs text-pink-100">42 años</span>
                                <span className="rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1 text-xs text-violet-100">Argentina</span>
                            </div>
                        </div>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                            <p>
                                Soy un apasionado de la tecnología. Además del desarrollo web, sigo formándome en
                                <span className="text-white"> sysadmin</span>, <span className="text-white">ciberseguridad</span> y
                                otras ramas, por oficio y por gusto.
                            </p>
                            <p className="text-slate-400">
                                Me define el código que escribo y también qué tan bien entiendo el sistema donde corre.
                                Busco soluciones seguras, eficientes y con presencia.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[11px] font-medium tracking-[0.28em] text-slate-500 uppercase">Áreas de interés</h3>
                        <ul className="mt-4 space-y-3">
                            {areas.map((area, index) => (
                                <motion.li
                                    key={area}
                                    initial={{ opacity: 0, x: 12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.06 }}
                                    className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3.5 text-sm text-slate-200"
                                >
                                    {area}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default ProfileSummary;
