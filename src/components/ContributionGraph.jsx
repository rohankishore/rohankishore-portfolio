import { useEffect, useMemo, useState } from 'react'
import { profile } from '../data/portfolioData'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function toKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function buildWeeks(days) {
  const today = startOfDay(new Date())
  const start = new Date(today)
  start.setDate(start.getDate() - 364)
  start.setDate(start.getDate() - start.getDay())

  const weeks = []
  const cursor = new Date(start)

  while (cursor <= today) {
    const week = []
    for (let i = 0; i < 7; i += 1) {
      const key = toKey(cursor)
      const count = days.get(key) ?? 0
      week.push({
        date: key,
        count,
        inRange: cursor >= start && cursor <= today,
      })
      cursor.setDate(cursor.getDate() + 1)
    }
    weeks.push(week)
  }

  return weeks
}

function levelFromCount(count, max) {
  if (count <= 0) return 0
  if (max <= 1) return 3
  const ratio = count / max
  if (ratio > 0.72) return 4
  if (ratio > 0.45) return 3
  if (ratio > 0.22) return 2
  return 1
}

export default function ContributionGraph() {
  const [days, setDays] = useState(() => new Map())
  const [total, setTotal] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${profile.githubHandle}`
        )
        if (!response.ok) throw new Error('Unable to load contributions')
        const payload = await response.json()
        const map = new Map()
        let sum = 0
        for (const entry of payload.contributions ?? []) {
          map.set(entry.date, entry.count)
          const age = (Date.now() - new Date(`${entry.date}T00:00:00`).getTime()) / 86400000
          if (age >= 0 && age <= 365) sum += entry.count
        }
        if (!cancelled) {
          setDays(map)
          setTotal(sum)
          setStatus('ready')
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const weeks = useMemo(() => buildWeeks(days), [days])
  const max = useMemo(() => {
    let peak = 0
    for (const count of days.values()) peak = Math.max(peak, count)
    return peak
  }, [days])

  const monthMarks = useMemo(() => {
    const marks = []
    let lastMonth = -1
    weeks.forEach((week, index) => {
      const first = week.find((day) => day.inRange)
      if (!first) return
      const month = new Date(`${first.date}T00:00:00`).getMonth()
      if (month !== lastMonth) {
        marks.push({ index, label: MONTHS[month] })
        lastMonth = month
      }
    })
    return marks
  }, [weeks])

  const gridStyle = { gridTemplateColumns: `repeat(${Math.max(weeks.length, 1)}, minmax(0, 1fr))` }

  return (
    <section className="contrib" aria-label="GitHub contributions">
      <div className="contrib__months" aria-hidden="true" style={gridStyle}>
        {weeks.map((week, index) => {
          const mark = monthMarks.find((item) => item.index === index)
          return <span key={week[0]?.date ?? index}>{mark?.label ?? ''}</span>
        })}
      </div>

      <div
        className="contrib__grid"
        role="img"
        aria-label="Contribution heatmap for the last 12 months"
        style={gridStyle}
      >
        {weeks.map((week, weekIndex) => (
          <div className="contrib__week" key={weekIndex}>
            {week.map((day) => (
              <span
                key={day.date}
                className={`contrib__cell contrib__cell--${levelFromCount(day.count, max)}`}
                title={`${day.date}: ${day.count} contributions`}
              />
            ))}
          </div>
        ))}
      </div>

      <p className="contrib__meta">
        {status === 'ready' && total !== null
          ? `${total.toLocaleString()} contributions · last 12 months`
          : status === 'error'
            ? 'Contribution graph unavailable'
            : 'Loading contributions…'}
      </p>
    </section>
  )
}
