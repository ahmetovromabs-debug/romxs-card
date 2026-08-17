import type { Language } from '../../shared/i18n'

export type Principle = {
  title: string
  body: string
}

export const principles: Record<Language, Principle[]> = {
  ru: [
    {
      title: 'Один рынок, одна сессия',
      body: 'Фокусируюсь на NASDAQ и конкретном временном окне. Ограничения помогают держать внимание на качестве решений.',
    },
    {
      title: 'Риск сначала, потом идея',
      body: 'До входа определяю сценарий и допустимый риск. Если условия не складываются, сделка не становится обязательной.',
    },
    {
      title: 'Процесс важнее сделки',
      body: 'Результат одной позиции не меняет рабочий процесс. Разбираю решения и возвращаюсь к плану.',
    },
    {
      title: 'ИИ-агенты как рабочая сила',
      body: 'Собираю системы, в которых агенты берут на себя повторяющиеся шаги. Человек задаёт рамки, проверяет качество и принимает решения.',
    },
  ],
  en: [
    {
      title: 'One market, one session',
      body: 'I focus on NASDAQ and a specific time window. Constraints keep attention on the quality of decisions.',
    },
    {
      title: 'Risk first, then the idea',
      body: 'I define the scenario and acceptable risk before entry. If the conditions do not align, a trade is not mandatory.',
    },
    {
      title: 'Process over a single trade',
      body: 'One position does not change the process. I review decisions and return to the plan.',
    },
    {
      title: 'AI agents as a workforce',
      body: 'I build systems where agents handle repeatable steps. People set boundaries, review quality, and make decisions.',
    },
  ],
}
