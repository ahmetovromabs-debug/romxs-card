import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Moon, Sun } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { PrinciplesAccordion } from '../features/approach/components/PrinciplesAccordion'
import { principles } from '../features/approach/content'
import { SessionPanel } from '../features/session/components/SessionPanel'
import { getSessionStatus, type SessionStatus } from '../features/session/lib/session-status'
import { useStored } from '../shared/hooks/use-stored'
import { translations, type Language, type TranslationKey } from '../shared/i18n'
import { Button, Chip } from '../shared/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
}

function useSessionStatus(): SessionStatus {
  const [status, setStatus] = useState(() => getSessionStatus(new Date()))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getSessionStatus(new Date()))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return status
}

function MotionSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
      transition={reduced ? { duration: 0 } : { duration: 0.22, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function App() {
  const [language, setLanguage] = useStored<Language>('romxs-language', 'ru')
  const [theme, setTheme] = useStored<'dark' | 'light'>('romxs-theme', () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )
  const status = useSessionStatus()
  const reduced = useReducedMotion()
  const translate = (key: TranslationKey) => translations[language][key]
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const initial = { opacity: 0, y: 8 }
  const animate = { opacity: 1, y: 0 }
  const entranceTransition = (delay: number) =>
    reduced ? { duration: 0 } : { duration: 0.22, delay, ease: [0.22, 1, 0.36, 1] }

  return (
    <div className="page-shell">
      <Header
        language={language}
        theme={theme}
        onLanguageChange={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
        onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
      <main className="container">
        <section className="hero" aria-labelledby="hero-title">
          <motion.div initial={initial} animate={animate} transition={entranceTransition(0)}>
            <span className="eyebrow">romxs / personal card</span>
          </motion.div>
          <motion.h1
            id="hero-title"
            initial={initial}
            animate={animate}
            transition={entranceTransition(0.05)}
          >
            romxs
          </motion.h1>
          <motion.p
            className="hero-role"
            initial={initial}
            animate={animate}
            transition={entranceTransition(0.1)}
          >
            {translate('role')}
          </motion.p>
          <motion.p
            className="hero-build"
            initial={initial}
            animate={animate}
            transition={entranceTransition(0.15)}
          >
            {translate('build')}
          </motion.p>
          <motion.div
            className="hero-meta"
            initial={initial}
            animate={animate}
            transition={entranceTransition(0.2)}
          >
            <Chip>{translate('location')}</Chip>
          </motion.div>
          <motion.div
            className="actions"
            initial={initial}
            animate={animate}
            transition={entranceTransition(0.25)}
          >
            <Button href="https://t.me/rommexxs" target="_blank" rel="noreferrer">
              {translate('contact')} <ArrowUpRight size={16} />
            </Button>
            <Button href="#session" variant="ghost">
              {translate('explore')} <ArrowDown size={16} />
            </Button>
          </motion.div>
        </section>

        <MotionSection>
          <section className="section" id="session" aria-labelledby="session-title">
            <p className="section-label" id="session-title">
              {translate('session')}
            </p>
            <SessionPanel status={status} language={language} translate={translate} />
          </section>
        </MotionSection>

        <MotionSection>
          <section className="section" aria-labelledby="work-title">
            <p className="section-label" id="work-title">
              {translate('work')}
            </p>
            <div className="cards">
              <article className="work-card">
                <h3>{translate('tradingTitle')}</h3>
                <p>{translate('tradingBody')}</p>
              </article>
              <article className="work-card">
                <h3>{translate('agentsTitle')}</h3>
                <p>{translate('agentsBody')}</p>
              </article>
            </div>
          </section>
        </MotionSection>

        <MotionSection>
          <section className="section" aria-labelledby="principles-title">
            <p className="section-label" id="principles-title">
              {translate('principles')}
            </p>
            <PrinciplesAccordion items={principles[language]} />
          </section>
        </MotionSection>
      </main>
      <Footer translate={translate} currentYear={currentYear} />
    </div>
  )
}

function Header({
  language,
  theme,
  onLanguageChange,
  onThemeChange,
}: {
  language: Language
  theme: 'dark' | 'light'
  onLanguageChange: () => void
  onThemeChange: () => void
}) {
  return (
    <header className="container header">
      <a className="wordmark" href="#" aria-label="romxs">
        romxs
      </a>
      <div className="header-actions">
        <button className="lang-toggle" onClick={onLanguageChange} aria-label="Change language">
          {language.toUpperCase()}
        </button>
        <button
          className="icon-button"
          onClick={onThemeChange}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}

function Footer({
  translate,
  currentYear,
}: {
  translate: (key: TranslationKey) => string
  currentYear: number
}) {
  return (
    <footer className="container footer">
      <div className="footer-inner">
        <div className="footer-copy">
          <Button href="https://t.me/rommexxs" target="_blank" rel="noreferrer">
            {translate('contact')} <ArrowUpRight size={16} />
          </Button>
          <p>{translate('answer')}</p>
          <p>{translate('disclaimer')}</p>
        </div>
        <span className="footer-year">© {currentYear} romxs</span>
      </div>
    </footer>
  )
}
