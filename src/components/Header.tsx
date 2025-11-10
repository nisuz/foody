import React from 'react'
import Link from 'next/link'

export default function Header() {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
      <nav>
        <Link href="/">Foody</Link>
      </nav>
    </header>
  )
}