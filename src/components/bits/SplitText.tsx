import { motion } from 'framer-motion';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  by?: 'char' | 'word';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
};

export default function SplitText({ text, className = '', delay = 0, by = 'char', as = 'span' }: Props) {
  const Tag = motion[as];
  const units = by === 'char' ? Array.from(text) : text.split(' ');
  const step = by === 'char' ? 0.028 : 0.07;

  return (
    <Tag
      className={className}
      style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ show: { transition: { staggerChildren: step, delayChildren: delay } } }}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          aria-hidden="true"
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          variants={{
            hidden: { opacity: 0, y: '0.6em', rotateX: -70, filter: 'blur(6px)' },
            show: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {unit === ' ' ? '\u00A0' : unit}
          {by === 'word' && i < units.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
