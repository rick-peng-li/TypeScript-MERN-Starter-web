import moment from 'moment'

export function formatDate(date: Date | string): string {
  return moment(date).format('YYYY-MM-DD HH:mm')
}

export function formatRelativeTime(date: Date | string): string {
  return moment(date).fromNow()
}