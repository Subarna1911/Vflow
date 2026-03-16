import React from 'react'

export default function CycleSignCard({className, children}) {
  return (
    <div className={`rounded-2xl w-50 px-8 py-4 border-none  ${className}`}>
    {children}
    </div>
  )
}
