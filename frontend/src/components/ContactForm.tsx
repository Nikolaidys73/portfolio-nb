import { useState } from 'react';
import { motion } from 'framer-motion';
import { sendContactMessage } from '../api/client';
import { toast } from 'sonner';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (sending) return;

        setSending(true);
        const pending = sendContactMessage(formData);

        toast.promise(
            pending.then((ok) => {
                if (!ok) throw new Error('fail');
                return ok;
            }),
            {
                loading: 'Enviando mensaje...',
                success: 'Mensaje enviado. Te respondo pronto.',
                error: 'No se pudo enviar. Intenta de nuevo.',
            },
        );

        const ok = await pending;
        if (ok) {
            setFormData({ name: '', email: '', message: '' });
        }
        setSending(false);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const fieldClass =
        'w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-white placeholder:text-slate-600 outline-none transition focus:border-pink-300/60 focus:ring-2 focus:ring-pink-400/20';

    return (
        <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl md:p-8"
        >
            <div className="space-y-2">
                <label htmlFor="name" className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">Nombre</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Cómo te llamas"
                    className={fieldClass}
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">Correo</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tucorreo@ejemplo.com"
                    className={fieldClass}
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">Mensaje</label>
                <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntame sobre tu proyecto"
                    className={`${fieldClass} resize-none`}
                />
            </div>

            <button
                type="submit"
                disabled={sending}
                className="w-full rounded-full bg-white py-3.5 text-sm font-semibold tracking-wide text-slate-950 transition hover:bg-pink-50 disabled:cursor-wait disabled:opacity-60"
            >
                {sending ? 'Enviando…' : 'Enviar mensaje'}
            </button>
        </motion.form>
    );
};

export default ContactForm;
