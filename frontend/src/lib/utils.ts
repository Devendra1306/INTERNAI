import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date))
}

export function formatSalary(min?: number, max?: number, currency = 'INR', period = 'month') {
  if (!min && !max) return 'Unpaid / Not specified'
  const fmt = (n: number) => currency === 'INR' ? `₹${(n/1000).toFixed(0)}K` : `$${n.toLocaleString()}`
  if (min && max) return `${fmt(min)}–${fmt(max)}/${period}`
  if (min) return `${fmt(min)}+/${period}`
  return `Up to ${fmt(max!)}/${period}`
}

export function getMatchColor(score: number) {
  if (score >= 80) return 'text-green-600 bg-green-50'
  if (score >= 60) return 'text-[#D946EF] bg-[#FDF2F8]'
  if (score >= 40) return 'text-yellow-600 bg-yellow-50'
  return 'text-gray-500 bg-gray-50'
}

export function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export function truncate(str: string, length: number) {
  return str.length > length ? str.slice(0, length) + '…' : str
}
