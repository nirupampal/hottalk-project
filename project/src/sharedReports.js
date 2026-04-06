import { useEffect, useState } from 'react'

const SHARED_REPORTS_KEY = 'hottalk-user-reports'
const SHARED_REPORTS_EVENT = 'hottalk:user-reports-change'

const normalizeSharedReport = (value) => {
  if (!value || typeof value !== 'object') {
    return null
  }

  const id = String(value.id || '').trim()
  const userId = String(value.userId || '').trim()
  const name = String(value.name || '').trim()
  const phone = String(value.phone || '').trim()
  const email = String(value.email || '').trim()
  const report = String(value.report || '').trim()
  const createdAt = Number(value.createdAt)

  if (!id || !userId || !name || !phone || !email || !report) {
    return null
  }

  return {
    id,
    userId,
    name,
    phone,
    email,
    report,
    createdAt: Number.isFinite(createdAt) ? createdAt : Date.now(),
  }
}

const normalizeSharedReports = (value) => {
  if (value == null || value === '') {
    return []
  }

  let parsed = value
  if (typeof value === 'string') {
    try {
      parsed = JSON.parse(value)
    } catch {
      return []
    }
  }

  if (!Array.isArray(parsed)) {
    return []
  }

  const seenIds = new Set()

  return parsed
    .map(normalizeSharedReport)
    .filter((report) => {
      if (!report || seenIds.has(report.id)) {
        return false
      }

      seenIds.add(report.id)
      return true
    })
    .sort((left, right) => right.createdAt - left.createdAt)
}

const dispatchSharedReportsEvent = (reports) => {
  if (typeof window === 'undefined') {
    return
  }

  window.dispatchEvent(
    new CustomEvent(SHARED_REPORTS_EVENT, {
      detail: { reports },
    }),
  )
}

export const readSharedReports = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const stored = window.localStorage.getItem(SHARED_REPORTS_KEY)
    return normalizeSharedReports(stored)
  } catch {
    return []
  }
}

export const setSharedReports = (nextValue) => {
  const currentReports = readSharedReports()
  const resolvedValue =
    typeof nextValue === 'function' ? nextValue(currentReports) : nextValue
  const nextReports = normalizeSharedReports(resolvedValue)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SHARED_REPORTS_KEY, JSON.stringify(nextReports))
    } catch {
      // Ignore storage failures and still update in-memory listeners.
    }
  }

  dispatchSharedReportsEvent(nextReports)
  return nextReports
}

export const appendSharedReport = ({ userId, name, phone, email, report }) => {
  const nextReport = normalizeSharedReport({
    id: `user-report-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    userId,
    name,
    phone,
    email,
    report,
    createdAt: Date.now(),
  })

  if (!nextReport) {
    return null
  }

  setSharedReports((currentReports) => [nextReport, ...currentReports])
  return nextReport
}

export const useSharedReports = () => {
  const [reports, setReportsState] = useState(() => readSharedReports())

  useEffect(() => {
    const syncReports = (value) => {
      setReportsState(normalizeSharedReports(value))
    }

    const handleSharedReportsChange = (event) => {
      syncReports(event.detail?.reports)
    }

    const handleStorage = (event) => {
      if (event.key !== SHARED_REPORTS_KEY) {
        return
      }

      syncReports(event.newValue)
    }

    window.addEventListener(SHARED_REPORTS_EVENT, handleSharedReportsChange)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(SHARED_REPORTS_EVENT, handleSharedReportsChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  return reports
}
