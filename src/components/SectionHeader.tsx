import { motion } from 'motion/react';

interface SectionHeaderProps {
  id?: string;
  tag: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export default function SectionHeader({ tag, title, subtitle, dark = false }: SectionHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-12 px-4"
    >
      <span className={`text-xs font-bold tracking-[0.2em] uppercase ${dark ? 'text-brand-gold' : 'text-brand-gold'}`}>
        {tag}
      </span>
      <h2 className={`mt-2 font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight ${dark ? 'text-white' : 'text-brand-green'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm md:text-base font-sans ${dark ? 'text-brand-cream/80' : 'text-brand-muted'}`}>
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-4 mt-6">
        <div className={`h-[1px] w-12 ${dark ? 'bg-brand-gold/30' : 'bg-brand-gold/40'}`}></div>
        <span className="text-brand-gold text-lg">✦</span>
        <div className={`h-[1px] w-12 ${dark ? 'bg-brand-gold/30' : 'bg-brand-gold/40'}`}></div>
      </div>
    </motion.div>
  );
}
