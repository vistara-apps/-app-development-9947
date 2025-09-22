import React from 'react'

export default function SubscriptionStatusBadge({ status }) {
  const variants = {
    active: 'bg-green-100 text-green-800',
    paused: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800'
  }

  const labels = {
    active: 'Active',
    paused: 'Paused',
    cancelled: 'Cancelled'
  }

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${variants[status]}`}>
      {labels[status]}
    </span>
  )
}