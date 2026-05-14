const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
})

export const formatDate = (value: string | null | undefined): string | null => {
  if (!value) return null
  return dateFormatter.format(new Date(value))
}

export const toDateInputValue = (val: string | null | undefined): string => {
  if (!val) return ''
  return val.slice(0, 10)
}
