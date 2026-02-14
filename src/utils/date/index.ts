import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'

dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

export function formatDate(
  date: Date | string | number,
  format: string = 'YYYY-MM-DD HH:mm:ss'
): string {
  return dayjs(date).format(format)
}

export function formatToDate(date: Date | string | number): string {
  return formatDate(date, 'YYYY-MM-DD')
}

export function formatToTime(date: Date | string | number): string {
  return formatDate(date, 'HH:mm:ss')
}

export function formatToDateTime(date: Date | string | number): string {
  return formatDate(date, 'YYYY-MM-DD HH:mm:ss')
}

export function getRelativeTime(date: Date | string | number): string {
  return dayjs(date).fromNow()
}

export function isToday(date: Date | string | number): boolean {
  return dayjs(date).isSame(dayjs(), 'day')
}

export function isYesterday(date: Date | string | number): boolean {
  return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day')
}

export function isThisWeek(date: Date | string | number): boolean {
  return dayjs(date).isSame(dayjs(), 'week')
}

export function isThisMonth(date: Date | string | number): boolean {
  return dayjs(date).isSame(dayjs(), 'month')
}

export function isThisYear(date: Date | string | number): boolean {
  return dayjs(date).isSame(dayjs(), 'year')
}

export function getStartOfDay(date: Date | string | number = new Date()): Date {
  return dayjs(date).startOf('day').toDate()
}

export function getEndOfDay(date: Date | string | number = new Date()): Date {
  return dayjs(date).endOf('day').toDate()
}

export function getStartOfWeek(date: Date | string | number = new Date()): Date {
  return dayjs(date).startOf('week').toDate()
}

export function getEndOfWeek(date: Date | string | number = new Date()): Date {
  return dayjs(date).endOf('week').toDate()
}

export function getStartOfMonth(date: Date | string | number = new Date()): Date {
  return dayjs(date).startOf('month').toDate()
}

export function getEndOfMonth(date: Date | string | number = new Date()): Date {
  return dayjs(date).endOf('month').toDate()
}

export function addDays(date: Date | string | number, days: number): Date {
  return dayjs(date).add(days, 'day').toDate()
}

export function subtractDays(date: Date | string | number, days: number): Date {
  return dayjs(date).subtract(days, 'day').toDate()
}

export function diffDays(date1: Date | string | number, date2: Date | string | number): number {
  return dayjs(date1).diff(dayjs(date2), 'day')
}

export function diffHours(date1: Date | string | number, date2: Date | string | number): number {
  return dayjs(date1).diff(dayjs(date2), 'hour')
}

export function diffMinutes(date1: Date | string | number, date2: Date | string | number): number {
  return dayjs(date1).diff(dayjs(date2), 'minute')
}

export function diffSeconds(date1: Date | string | number, date2: Date | string | number): number {
  return dayjs(date1).diff(dayjs(date2), 'second')
}

export default {
  formatDate,
  formatToDate,
  formatToTime,
  formatToDateTime,
  getRelativeTime,
  isToday,
  isYesterday,
  isThisWeek,
  isThisMonth,
  isThisYear,
  getStartOfDay,
  getEndOfDay,
  getStartOfWeek,
  getEndOfWeek,
  getStartOfMonth,
  getEndOfMonth,
  addDays,
  subtractDays,
  diffDays,
  diffHours,
  diffMinutes,
  diffSeconds
}
