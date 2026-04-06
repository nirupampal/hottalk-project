import { useEffect, useState } from 'react'
import { resolveSharedStateUserKey } from './sharedUserState.js'

export const DEFAULT_WITHDRAW_TOTAL = 0

const WITHDRAW_TOTAL_KEY_PREFIX = 'hottalk-withdraw-total'
const WITHDRAW_TOTAL_EVENT = 'hottalk:withdraw-total-change'
const PENDING_WITHDRAW_KEY_PREFIX = 'hottalk-pending-withdraw'
const PENDING_WITHDRAW_EVENT = 'hottalk:pending-withdraw-change'

const getWithdrawTotalStorageKey = (userKey) =>
  userKey ? `${WITHDRAW_TOTAL_KEY_PREFIX}:${userKey}` : ''

const getPendingWithdrawStorageKey = (userKey) =>
  userKey ? `${PENDING_WITHDRAW_KEY_PREFIX}:${userKey}` : ''

const normalizeAmount = (value) => {
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) {
    return 0
  }
  return Math.max(0, parsed)
}

const dispatchSharedEvent = (name, detail) => {
  if (typeof window === 'undefined') {
    return
  }

  window.dispatchEvent(
    new CustomEvent(name, {
      detail,
    }),
  )
}

export const readSharedWithdrawTotal = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWithdrawTotalStorageKey(userKey)

  if (typeof window === 'undefined' || !storageKey) {
    return DEFAULT_WITHDRAW_TOTAL
  }

  try {
    const stored = window.localStorage.getItem(storageKey)
    if (stored == null) {
      return DEFAULT_WITHDRAW_TOTAL
    }
    return normalizeAmount(stored)
  } catch {
    return DEFAULT_WITHDRAW_TOTAL
  }
}

export const setSharedWithdrawTotal = (user, nextValue) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWithdrawTotalStorageKey(userKey)

  if (!storageKey) {
    return DEFAULT_WITHDRAW_TOTAL
  }

  const currentTotal = readSharedWithdrawTotal(userKey)
  const resolvedValue =
    typeof nextValue === 'function' ? nextValue(currentTotal) : nextValue
  const nextTotal = normalizeAmount(resolvedValue)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey, String(nextTotal))
    } catch {
      // Ignore storage failures and still update listeners in memory.
    }
  }

  dispatchSharedEvent(WITHDRAW_TOTAL_EVENT, { userKey, total: nextTotal })
  return nextTotal
}

const normalizePendingWithdrawRequest = (value) => {
  if (value == null || value === '') {
    return null
  }

  let parsed = value
  if (typeof value === 'string') {
    try {
      parsed = JSON.parse(value)
    } catch {
      return null
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    return null
  }

  const amount = normalizeAmount(parsed.amount)
  const upiId = String(parsed.upiId || '').trim()
  const createdAt = Number(parsed.createdAt)

  if (!amount || !upiId) {
    return null
  }

  return {
    amount,
    upiId,
    createdAt: Number.isFinite(createdAt) ? createdAt : Date.now(),
  }
}

export const readSharedPendingWithdrawRequest = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getPendingWithdrawStorageKey(userKey)

  if (typeof window === 'undefined' || !storageKey) {
    return null
  }

  try {
    const stored = window.localStorage.getItem(storageKey)
    return normalizePendingWithdrawRequest(stored)
  } catch {
    return null
  }
}

export const setSharedPendingWithdrawRequest = (user, nextValue) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getPendingWithdrawStorageKey(userKey)

  if (!storageKey) {
    return null
  }

  const currentRequest = readSharedPendingWithdrawRequest(userKey)
  const resolvedValue =
    typeof nextValue === 'function' ? nextValue(currentRequest) : nextValue
  const nextRequest = normalizePendingWithdrawRequest(resolvedValue)

  if (typeof window !== 'undefined') {
    try {
      if (nextRequest) {
        window.localStorage.setItem(storageKey, JSON.stringify(nextRequest))
      } else {
        window.localStorage.removeItem(storageKey)
      }
    } catch {
      // Ignore storage failures and still update listeners in memory.
    }
  }

  dispatchSharedEvent(PENDING_WITHDRAW_EVENT, { userKey, request: nextRequest })
  return nextRequest
}

export const useSharedWithdrawTotal = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWithdrawTotalStorageKey(userKey)
  const [withdrawTotal, setWithdrawTotalState] = useState(() => readSharedWithdrawTotal(userKey))

  useEffect(() => {
    setWithdrawTotalState(readSharedWithdrawTotal(userKey))
  }, [userKey])

  useEffect(() => {
    const syncTotal = (value) => {
      setWithdrawTotalState(normalizeAmount(value))
    }

    const handleWithdrawTotalChange = (event) => {
      if (event.detail?.userKey !== userKey) {
        return
      }
      syncTotal(event.detail?.total)
    }

    const handleStorage = (event) => {
      if (event.key !== storageKey) {
        return
      }
      syncTotal(event.newValue)
    }

    if (!storageKey) {
      return undefined
    }

    window.addEventListener(WITHDRAW_TOTAL_EVENT, handleWithdrawTotalChange)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(WITHDRAW_TOTAL_EVENT, handleWithdrawTotalChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [storageKey, userKey])

  const setWithdrawTotal = (nextValue) => {
    const nextTotal = setSharedWithdrawTotal(userKey, nextValue)
    setWithdrawTotalState(nextTotal)
    return nextTotal
  }

  return [withdrawTotal, setWithdrawTotal]
}

export const useSharedPendingWithdrawRequest = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getPendingWithdrawStorageKey(userKey)
  const [pendingWithdrawRequest, setPendingWithdrawRequestState] = useState(() =>
    readSharedPendingWithdrawRequest(userKey),
  )

  useEffect(() => {
    setPendingWithdrawRequestState(readSharedPendingWithdrawRequest(userKey))
  }, [userKey])

  useEffect(() => {
    const syncRequest = (value) => {
      setPendingWithdrawRequestState(normalizePendingWithdrawRequest(value))
    }

    const handlePendingWithdrawChange = (event) => {
      if (event.detail?.userKey !== userKey) {
        return
      }
      syncRequest(event.detail?.request)
    }

    const handleStorage = (event) => {
      if (event.key !== storageKey) {
        return
      }
      syncRequest(event.newValue)
    }

    if (!storageKey) {
      return undefined
    }

    window.addEventListener(PENDING_WITHDRAW_EVENT, handlePendingWithdrawChange)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(PENDING_WITHDRAW_EVENT, handlePendingWithdrawChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [storageKey, userKey])

  const setPendingWithdrawRequest = (nextValue) => {
    const nextRequest = setSharedPendingWithdrawRequest(userKey, nextValue)
    setPendingWithdrawRequestState(nextRequest)
    return nextRequest
  }

  return [pendingWithdrawRequest, setPendingWithdrawRequest]
}
