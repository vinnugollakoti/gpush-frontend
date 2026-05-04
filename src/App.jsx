import { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight, FiCopy, FiExternalLink, FiTerminal } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { packageData, developer } from './data/packageData';

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const titleLetters = 'gpushx'.split('');

function copyText(text) {
  navigator.clipboard?.writeText(text);
}

function Navbar() {
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Developer', '#developer'],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-void/60 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-reactor/60 bg-reactor/10 text-reactor shadow-neon">
            <FiTerminal />
          </span>
          <span className="font-display text-lg font-black tracking-[0.24em] text-white group-hover:text-reactor">
            GPUSHX
          </span>
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 sm:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-reactor">
              {label}
            </a>
          ))}
        </div>
        <a href={packageData.repoLink} target="_blank" rel="noreferrer" className="glow-button hidden sm:inline-flex">
          npm <FiExternalLink />
        </a>
      </nav>
    </header>
  );
}

function AnimatedBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        left: `${(index * 29) % 100}%`,
        top: `${(index * 47) % 100}%`,
        size: 2 + (index % 4),
        delay: (index % 9) * 0.42,
        duration: 5 + (index % 7),
      })),
    [],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute inset-0 bg-cyber-grid bg-[length:46px_46px] opacity-35" />
      <motion.div
        className="absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-reactor to-transparent opacity-70"
        animate={{ y: [0, 520, 0], opacity: [0.15, 0.85, 0.15] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-plasma to-transparent opacity-60"
        animate={{ x: ['-38vw', '38vw', '-38vw'], opacity: [0.1, 0.65, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-1/4 top-16 h-72 w-[150vw] rotate-[-9deg] bg-gradient-to-r from-reactor/0 via-reactor/30 to-plasma/0 blur-3xl"
        animate={{ x: ['-9%', '9%', '-9%'], opacity: [0.2, 0.58, 0.2] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-0 h-72 w-[140vw] rotate-[7deg] bg-gradient-to-r from-acid/0 via-plasma/20 to-warning/0 blur-3xl"
        animate={{ x: ['8%', '-8%', '8%'], opacity: [0.16, 0.46, 0.16] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{ y: [-12, 14, -12], opacity: [0.15, 0.9, 0.15], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <div className="scanline" />
    </div>
  );
}

function HeroTitle() {
  return (
    <motion.h1
      className="hero-title mt-7 font-display text-6xl font-black uppercase leading-none text-white sm:text-8xl lg:text-[9.4rem]"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.22 } } }}
      aria-label="gpushx"
    >
      {titleLetters.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="glitch-letter"
          data-text={letter}
          variants={{
            hidden: { opacity: 0, y: 34, scale: 0.82, filter: 'blur(12px)' },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              transition: { type: 'spring', stiffness: 230, damping: 18 },
            },
          }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.h1>
  );
}

function TerminalAnimation() {
  const commands = useMemo(() => ['npm install gpushx', 'gpushx init', 'gpushx deploy'], []);
  const [commandIndex, setCommandIndex] = useState(0);
  const [visibleText, setVisibleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = commands[commandIndex];
    const isComplete = visibleText === current;
    const isEmpty = visibleText === '';
    const delay = isComplete && !isDeleting ? 1150 : isDeleting ? 34 : 58;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && isEmpty) {
        setIsDeleting(false);
        setCommandIndex((index) => (index + 1) % commands.length);
        return;
      }

      setVisibleText((text) =>
        isDeleting ? current.slice(0, Math.max(text.length - 1, 0)) : current.slice(0, text.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [commandIndex, commands, isDeleting, visibleText]);

  return (
    <motion.div
      className="terminal-stage"
      initial={{ opacity: 0, y: 34, rotateX: -10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="terminal-glow" />
      <div className="terminal-window">
        <div className="terminal-topbar">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-plasma" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning" />
            <span className="h-2.5 w-2.5 rounded-full bg-acid" />
            <span className="ml-3 font-mono text-xs uppercase tracking-[0.24em] text-slate-400">gpushx live shell</span>
          </div>
          <button className="icon-button" onClick={() => copyText(commands.join('\n'))} aria-label="Copy animated terminal commands">
            <FiCopy />
          </button>
        </div>
        <div className="space-y-4 p-5 font-mono text-sm text-slate-200 sm:p-6 sm:text-base">
          <div className="text-slate-500">~/launchpad</div>
          <div className="min-h-8 text-lg text-white sm:text-xl">
            <span className="text-reactor">$ </span>
            <span>{visibleText}</span>
            <span className="terminal-cursor" />
          </div>
          <div className="grid gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 sm:grid-cols-3">
            <span>github ready</span>
            <span>vercel linked</span>
            <span>render armed</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CodeBlock({ lines, title = 'terminal' }) {
  const text = lines.join('\n');

  return (
    <div className="overflow-hidden border border-reactor/30 bg-black/70 shadow-neon backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-plasma" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning" />
          <span className="h-2.5 w-2.5 rounded-full bg-acid" />
          <span className="ml-3 font-mono text-xs uppercase tracking-[0.22em] text-slate-400">{title}</span>
        </div>
        <button className="icon-button" onClick={() => copyText(text)} aria-label={`Copy ${title} code`}>
          <FiCopy />
        </button>
      </div>
      <pre className="code-scroll p-5 text-sm leading-7 text-slate-100 sm:text-base">
        <code>
          {lines.map((line) => (
            <span key={line} className="block">
              <span className="select-none text-reactor">$ </span>
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function FeatureCard({ feature, index }) {
  return (
    <motion.article variants={fadeIn} className="feature-card group">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-reactor">{feature.kicker}</p>
        <span className="font-display text-4xl font-black text-white/10 transition group-hover:text-plasma/35">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-7 font-display text-xl font-bold text-white">{feature.title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{feature.body}</p>
    </motion.article>
  );
}

function SocialIcons() {
  const links = [
    ['LinkedIn', developer.links.linkedin, FaLinkedin],
    ['X', developer.links.x, FaXTwitter],
    ['GitHub', developer.links.github, FaGithub],
  ];

  return (
    <div className="flex gap-3">
      {links.map(([label, href, Icon]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="social-link" aria-label={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}

function HomePage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 75, damping: 22, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 75, damping: 22, mass: 0.4 });
  const leftX = useTransform(springX, [-1, 1], [-18, 18]);
  const leftY = useTransform(springY, [-1, 1], [-12, 12]);
  const rightX = useTransform(springX, [-1, 1], [20, -20]);
  const rightY = useTransform(springY, [-1, 1], [16, -16]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      id="home"
      className="hero-shell relative mx-auto min-h-screen max-w-7xl overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-36"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <div aria-hidden="true" className="hero-orbit hero-orbit-one" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-two" />
      <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_.92fr]">
        <motion.div variants={fadeIn} style={{ x: leftX, y: leftY }} className="max-w-3xl">
          <motion.div
            className="inline-flex items-center gap-3 border border-acid/30 bg-acid/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-acid shadow-acid backdrop-blur"
            initial={{ opacity: 0, y: -14, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            latest v{packageData.version} · updated {packageData.npmModified}
          </motion.div>
          <HeroTitle />
          <motion.p
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl"
            initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.72, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            {packageData.description}
          </motion.p>
          <motion.div
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.92, duration: 0.65, ease: 'easeOut' }}
          >
            <div className="flex min-w-0 flex-1 items-center border border-white/10 bg-black/70 px-4 py-3 font-mono text-sm text-reactor shadow-neon">
              <span className="truncate">{packageData.installCommand}</span>
            </div>
            <button className="glow-button justify-center" onClick={() => copyText(packageData.installCommand)}>
              Copy <FiCopy />
            </button>
          </motion.div>
          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.06, type: 'spring', stiffness: 190, damping: 17 }}
          >
            <motion.a href="#features" className="primary-cta pulse-cta" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              Get Started <FiArrowUpRight />
            </motion.a>
            <a href={packageData.repoLink} target="_blank" rel="noreferrer" className="secondary-cta">
              View Package <FiExternalLink />
            </a>
          </motion.div>
        </motion.div>
        <motion.div variants={fadeIn} style={{ x: rightX, y: rightY }} className="relative">
          <TerminalAnimation />
        </motion.div>
      </motion.div>
      <motion.a
        href="#features"
        className="scroll-cue"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.7, ease: 'easeOut' }}
        aria-label="Scroll for more details"
      >
        <span>Scroll for more details</span>
        <span className="scroll-cue-line" />
      </motion.a>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="border-y border-white/10 bg-white/[0.025] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-120px' }}>
          <motion.div variants={fadeIn} className="max-w-3xl">
            <p className="section-kicker">features</p>
            <h2 className="section-title">A terminal cockpit for shipping code.</h2>
          </motion.div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {packageData.features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
          <motion.div variants={fadeIn} className="mt-10">
            <CodeBlock title="usage map" lines={packageData.usage} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[.86fr_1.14fr] lg:px-8">
      <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <p className="section-kicker">about</p>
        <h2 className="section-title">Built for developers who live in the terminal.</h2>
      </motion.div>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-5 text-lg leading-9 text-slate-300">
        <motion.p variants={fadeIn}>
          gpushx packages the `gpush` CLI: a practical automation layer for creating GitHub repositories, pushing branches, checking repo state, opening merge flows, creating gists, and managing visibility.
        </motion.p>
        <motion.p variants={fadeIn}>
          It was built to remove the slow loop of opening GitHub, creating a repo, copying setup commands, wiring remotes, pushing branches, and repeating that ritual for every project.
        </motion.p>
        <motion.p variants={fadeIn}>
          The target user is a developer moving quickly across experiments, frontend apps, backend services, and client projects who wants GitHub, Vercel, and Render workflows to feel like one command surface.
        </motion.p>
      </motion.div>
    </section>
  );
}

function DeveloperSection() {
  return (
    <section id="developer" className="px-4 py-24 sm:px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeIn} className="mx-auto max-w-4xl">
        <p className="section-kicker text-center">developer</p>
        <h2 className="section-title text-center">Meet the builder.</h2>
        <div className="profile-card group mx-auto mt-12 max-w-2xl">
          <div className="relative grid h-28 w-28 place-items-center overflow-hidden border border-reactor/50 bg-black text-5xl font-impact text-reactor shadow-neon">
            VR
            <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-reactor via-plasma to-acid" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-3xl font-black text-white">{developer.name}</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-acid">{developer.role}</p>
            <p className="mt-5 text-base leading-7 text-slate-300">{developer.bio}</p>
            <div className="mt-6">
              <SocialIcons />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>gpushx v{packageData.version} · MIT · CLI automation for GitHub, Vercel, and Render.</p>
        <a href="#home" className="font-mono uppercase tracking-[0.22em] text-reactor transition hover:text-acid">
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main>
        <HomePage />
        <FeaturesSection />
        <AboutPage />
        <DeveloperSection />
      </main>
      <Footer />
    </>
  );
}
