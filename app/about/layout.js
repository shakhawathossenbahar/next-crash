import Link from 'next/link'
import React from 'react'

export default function AboutLayout({ children }) {
  return (
    <div>
      <nav className='mb-6'>
        <ul className='ml-5 flex gap-6 border-b border-gray-800'>
          <li className='text-4xl'><Link href="/about/mission">Mission</Link></li>
          <li className='text-4xl'><Link href="/about/vision">Vision</Link></li>
        </ul>
      </nav>

      {/* What we want to print in the about page */}
      {children}
    </div>
  )
}