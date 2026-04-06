import { useEffect, useState } from 'react'
import { resolveSharedStateUserKey } from './sharedUserState.js'

export const DEFAULT_WALLET_BALANCE = 0

const WALLET_BALANCE_KEY_PREFIX = 'hottalk-wallet-balance'
const WALLET_BALANCE_EVENT = 'hottalk:wallet-balance-change'

const getWalletBalanceStorageKey = (userKey) =>
  userKey ? `${WALLET_BALANCE_KEY_PREFIX}:${userKey}` : ''

const normalizeWalletBalance = (value) => {
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) {
    return DEFAULT_WALLET_BALANCE
  }
  return Math.max(0, parsed)
}

export const readSharedWalletBalance = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWalletBalanceStorageKey(userKey)

  if (typeof window === 'undefined' || !storageKey) {
    return DEFAULT_WALLET_BALANCE
  }

  try {
    const stored = window.localStorage.getItem(storageKey)
    if (stored == null) {
      return DEFAULT_WALLET_BALANCE
    }
    return normalizeWalletBalance(stored)
  } catch {
    return DEFAULT_WALLET_BALANCE
  }
}

const broadcastWalletBalance = (userKey, balance) => {
  if (typeof window === 'undefined' || !userKey) {
    return
  }

  window.dispatchEvent(
    new CustomEvent(WALLET_BALANCE_EVENT, {
      detail: { userKey, balance },
    }),
  )
}

export const setSharedWalletBalance = (user, nextValue) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWalletBalanceStorageKey(userKey)

  if (!storageKey) {
    return DEFAULT_WALLET_BALANCE
  }

  const currentBalance = readSharedWalletBalance(userKey)
  const resolvedValue =
    typeof nextValue === 'function' ? nextValue(currentBalance) : nextValue
  const nextBalance = normalizeWalletBalance(resolvedValue)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey, String(nextBalance))
    } catch {
      // Ignore storage failures and still update in-memory listeners.
    }
  }

  broadcastWalletBalance(userKey, nextBalance)
  return nextBalance
}

export const useSharedWalletBalance = (user) => {
  const userKey = resolveSharedStateUserKey(user)
  const storageKey = getWalletBalanceStorageKey(userKey)
  const [walletBalance, setWalletBalanceState] = useState(() => readSharedWalletBalance(userKey))

  useEffect(() => {
    setWalletBalanceState(readSharedWalletBalance(userKey))
    if (user && typeof user.walletBalance === 'number') {
      setSharedWalletBalance(userKey, user.walletBalance)
      setWalletBalanceState(normalizeWalletBalance(user.walletBalance))
    }
  }, [user, userKey])

  useEffect(() => {
    const syncFromBalance = (balance) => {
      setWalletBalanceState(normalizeWalletBalance(balance))
    }

    const handleWalletBalanceChange = (event) => {
      if (event.detail?.userKey !== userKey) {
        return
      }
      syncFromBalance(event.detail?.balance)
    }

    const handleStorage = (event) => {
      if (event.key !== storageKey) {
        return
      }
      syncFromBalance(event.newValue)
    }

    if (!storageKey) {
      return undefined
    }

    window.addEventListener(WALLET_BALANCE_EVENT, handleWalletBalanceChange)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(WALLET_BALANCE_EVENT, handleWalletBalanceChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [storageKey, userKey])

  const setWalletBalance = (nextValue) => {
    const nextBalance = setSharedWalletBalance(userKey, nextValue)
    setWalletBalanceState(nextBalance)
    return nextBalance
  }

  return [walletBalance, setWalletBalance]
}
