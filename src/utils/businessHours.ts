interface DailyHours {
  timeZone: string
  opens: string
  closes: string
}

export function isStoreOpen({ timeZone, opens, closes }: DailyHours, date = new Date()) {
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hourCycle: 'h23',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)

  // HH:mm ordena cronologicamente. O minuto de fechamento já está fora do período.
  return opens > closes
    ? localTime >= opens || localTime < closes
    : localTime >= opens && localTime < closes
}
