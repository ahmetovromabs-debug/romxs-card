import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Principle } from '../content'

export function PrinciplesAccordion({ items }: { items: Principle[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <AccordionItem
          key={item.title}
          item={item}
          open={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          panelId={`principle-${index}`}
        />
      ))}
    </div>
  )
}

function AccordionItem({
  item,
  open,
  onToggle,
  panelId,
}: {
  item: Principle
  open: boolean
  onToggle: () => void
  panelId: string
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    const content = contentRef.current
    if (!content) return

    const measure = () => setContentHeight(content.scrollHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="accordion-item">
      <button
        className="accordion-trigger"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {item.title}
        <ChevronDown className={`chevron ${open ? 'chevron-open' : ''}`} size={18} />
      </button>
      <div
        className="accordion-content"
        id={panelId}
        style={{ height: open ? contentHeight : 0, opacity: open ? 1 : 0 }}
      >
        <div ref={contentRef}>
          <p className="accordion-body">{item.body}</p>
        </div>
      </div>
    </div>
  )
}
