import { motion } from 'framer-motion'
import type { SessionStatus } from '../lib/session-status'
import { formatDate, formatTime, formatCountdown } from '../../../shared/lib/format-time'
import { Chip } from '../../../shared/ui/Button'
import type { TranslationKey } from '../../../shared/i18n'

type Translate = (key: TranslationKey) => string

export function SessionPanel({
  status,
  language,
  translate,
}: {
  status: SessionStatus
  language: 'ru' | 'en'
  translate: Translate
}) {
  const statusLabel =
    status.state === 'open'
      ? language === 'ru'
        ? 'Идёт AM-сессия'
        : 'AM session is open'
      : status.state === 'preopen'
        ? language === 'ru'
          ? 'До открытия AM-сессии'
          : 'AM session opens soon'
        : translate('closed')
  const sessionHint =
    status.state === 'open'
      ? `${translate('until')} ${formatTime(status.amClose, 'America/New_York')}`
      : `${translate('opens')} ${formatTime(status.nextOpen, 'America/New_York', { weekday: 'short' })}`

  return (
    <div className="session-card">
      <div className="session-top">
        <div>
          <motion.span
            key={status.state}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`status status-${status.state}`}
          >
            {statusLabel}
          </motion.span>
          <p className="session-count tabular">{formatCountdown(status.secondsRemaining)}</p>
          <p className="session-sub">{sessionHint}</p>
        </div>
        <Chip>{formatDate(status.now, 'America/New_York')}</Chip>
      </div>
      <div className="time-grid">
        <TimeItem label={translate('ny')} value={formatTime(status.now, 'America/New_York')} />
        <TimeItem
          label={translate('tyumen')}
          value={formatTime(status.now, 'Asia/Yekaterinburg')}
        />
        <TimeItem label={translate('amToday')} value={status.tyumenAmOpenLabel} />
      </div>
      <div className="session-details">
        <div className="session-detail">
          <span>{translate('amWindow')}</span>
          <strong className="tabular">09:30–12:00 ET</strong>
        </div>
        <div className="session-detail">
          <span>{translate('regularHours')}</span>
          <strong className="tabular">09:30–16:00 ET</strong>
        </div>
      </div>
      <p className="disclaimer">{translate('holidays')}</p>
    </div>
  )
}

function TimeItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="time-item">
      <div className="time-label">{label}</div>
      <div className="time-value tabular">{value}</div>
    </div>
  )
}
