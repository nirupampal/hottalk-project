export const resolveSharedStateUserKey = (value) => {
  if (!value) {
    return ''
  }

  if (typeof value === 'string') {
    return value.trim().toLowerCase()
  }

  if (typeof value !== 'object') {
    return ''
  }

  const rawKey =
    value.email ||
    value.username ||
    value.userId ||
    value.id ||
    value.phone ||
    ''

  return String(rawKey).trim().toLowerCase()
}
