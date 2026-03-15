import React from 'react'

export default function StackCard({ children, className }) {
  return (
    <div className={`border-2 rounded-4xl w-full h-auto min-h-150 border-secondary-dark md:px-8 px-6 py-3 ${className}`}>
      {children}
    </div>
  )
}
