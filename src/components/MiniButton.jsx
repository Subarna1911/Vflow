import React from 'react'

export default function MiniButton({children, className}) {
  return (
    <div className={`w-full md:w-60 border-secondary-dark border font-body rounded-full py-2.5 px-8 text-sm  transition-all duration-150 ease-out cursor-pointer hover:-translate-y-0.5  text-center ${className}`}>
      {children}
    </div>
  )
}
