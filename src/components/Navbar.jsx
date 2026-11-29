import { useState } from 'react'
import strawberry from '../../assets/strawberry tab icon.svg'

export const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (

    <nav className='fixed top-0 left-0 z-50 w-full bg-primary px-8 py-4 shadow-md md:flex md:justify-between'>

      <div className='progress-bar' />

      {/* brand / logo section (strawberry icon, portfolio title, at mobile hamburger button) */}
      <div className='flex justify-between gap-1'>
        
        <img src={strawberry} alt='logo-icon' className='h-7 w-7' />
        <h1 className='text-2xl font-bold text-ink transition duration-300 hover:text-accent-two'>Portfolio</h1>

        {/* hamburger button para sa mobile view */}
        <button onClick={() => setOpen(!open)} className='font-extrabold md:hidden'>☰</button>
      </div>

      {/* navigation links list (nagiging dropdown sa mobile, horizontal row sa desktop) */}
      <ul
        className={`${open ? 'flex' : 'hidden'}
        absolute right-7 top-13 w-48 flex-col gap-4 rounded-lg bg-secondary p-4 text-center text-ink shadow-lg
        md:static md:flex md:w-auto md:flex-row md:gap-6 md:rounded-none md:bg-transparent md:p-0 md:py-1 md:shadow-none
        [&_a]:relative [&_a]:after:absolute [&_a]:after:left-0 [&_a]:after:-bottom-1 [&_a]:after:h-0.5 [&_a]:after:w-0 [&_a]:after:bg-ink 
        [&_a]:after:transition-all [&_a]:hover:after:w-full [&_a]:hover:text-accent-two [&_a]:transition-colors [&_a]:hover:after:bg-accent-two`}
      >
        <li><a href='#Home' onClick={() => setOpen(false)}>Home</a></li>
        <li><a href='#About' onClick={() => setOpen(false)}>About</a></li>
        <li><a href='#Education' onClick={() => setOpen(false)}>Education</a></li>
        <li><a href='#Projects' onClick={() => setOpen(false)}>Projects</a></li>
        <li><a href='#Contacts' onClick={() => setOpen(false)}>Contacts</a></li>
      </ul>

    </nav>

  )
}