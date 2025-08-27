import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex gap-4 justify-center p-4 bg-slate-300 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold'>

        <Link href="/">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/contact">Contact</Link>
    </div>
  )
}

export default Navbar