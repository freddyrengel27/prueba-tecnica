import React from 'react'

export default function Loader({ size = 'h-8 w-8' }) {
  return (
    <div className={`flex items-center justify-center min-h-screen w-full`}>
      <div className={`animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600 ${size}`} />
    </div>
  )
}
