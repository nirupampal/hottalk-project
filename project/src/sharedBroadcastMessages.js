import { useEffect, useState } from 'react'

const BROADCAST_MESSAGES_KEY = 'hottalk-broadcast-messages'
const BROADCAST_MESSAGES_EVENT = 'hottalk:broadcast-messages-change'
const BROADCAST_MESSAGES_RESET_MARKER_KEY = 'hottalk-broadcast-messages-reset-marker'
const BROADCAST_MESSAGES_RESET_VERSION = '2026-03-25-clear-history'

const ensureBroadcastHistoryReset = () => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const currentMarker = window.localStorage.getItem(BROADCAST_MESSAGES_RESET_MARKER_KEY)
    if (currentMarker === BROADCAST_MESSAGES_RESET_VERSION) {
      return
    }

    window.localStorage.removeItem(BROADCAST_MESSAGES_KEY)
    window.localStorage.setItem(
      BROADCAST_MESSAGES_RESET_MARKER_KEY,
      BROADCAST_MESSAGES_RESET_VERSION,
    )
  } catch {
    // Ignore storage failures and fall back to the current in-memory value.
  }
}

const normalizeBroadcastMessage = (value) => {
  if (!value || typeof value !== 'object') {
    return null
  }

  const source = value.source === 'agency' ? 'agency' : value.source === 'admin' ? 'admin' : ''
  const text = String(value.text || '').trim()
  const createdAt = Number(value.createdAt)
  const id = String(value.id || '').trim()

  if (!source || !text || !id) {
    return null
  }

  return {
    id,
    source,
    text,
    createdAt: Number.isFinite(createdAt) ? createdAt : Date.now(),
  }
}

const normalizeBroadcastMessages = (value) => {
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
    .map(normalizeBroadcastMessage)
    .filter((message) => {
      if (!message || seenIds.has(message.id)) {
        return false
      }

      seenIds.add(message.id)
      return true
    })
    .sort((left, right) => left.createdAt - right.createdAt)
}

const dispatchBroadcastEvent = (messages) => {
  if (typeof window === 'undefined') {
    return
  }

  window.dispatchEvent(
    new CustomEvent(BROADCAST_MESSAGES_EVENT, {
      detail: { messages },
    }),
  )
}

export const readSharedBroadcastMessages = () => {
  if (typeof window === 'undefined') {
    return []
  }

  ensureBroadcastHistoryReset()

  try {
    const stored = window.localStorage.getItem(BROADCAST_MESSAGES_KEY)
    return normalizeBroadcastMessages(stored)
  } catch {
    return []
  }
}

export const setSharedBroadcastMessages = (nextValue) => {
  const currentMessages = readSharedBroadcastMessages()
  const resolvedValue =
    typeof nextValue === 'function' ? nextValue(currentMessages) : nextValue
  const nextMessages = normalizeBroadcastMessages(resolvedValue)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(BROADCAST_MESSAGES_KEY, JSON.stringify(nextMessages))
    } catch {
      // Ignore storage failures and still update listeners in memory.
    }
  }

  dispatchBroadcastEvent(nextMessages)
  return nextMessages
}

export const appendSharedBroadcastMessage = ({ source, text }) => {
  const nextMessage = normalizeBroadcastMessage({
    id: `${source}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    source,
    text,
    createdAt: Date.now(),
  })

  if (!nextMessage) {
    return null
  }

  setSharedBroadcastMessages((currentMessages) => [...currentMessages, nextMessage])
  return nextMessage
}

export const useSharedBroadcastMessages = () => {
  const [messages, setMessagesState] = useState(() => readSharedBroadcastMessages())

  useEffect(() => {
    const syncMessages = (value) => {
      setMessagesState(normalizeBroadcastMessages(value))
    }

    const handleBroadcastChange = (event) => {
      syncMessages(event.detail?.messages)
    }

    const handleStorage = (event) => {
      if (event.key !== BROADCAST_MESSAGES_KEY) {
        return
      }
      syncMessages(event.newValue)
    }

    window.addEventListener(BROADCAST_MESSAGES_EVENT, handleBroadcastChange)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(BROADCAST_MESSAGES_EVENT, handleBroadcastChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const appendMessage = (message) => {
    const nextMessage = appendSharedBroadcastMessage(message)
    return nextMessage
  }

  return [messages, appendMessage]
}
