import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [['Work', '/projects'], ['About', '/about'], ['Contact', '/contact']];
  return <nav className="fixed top-0 left-0 right-0 z-[100] bg-vanilla/95 backdrop-blur-md border-b border-ink/10">
    <div className="container flex items-center justify-between py-4 md:py-5">
      <NavLink to="/" className="font-extrabold text-xl tracking-[-.05em]">Abhishek<span className="text-indigo-muted">.</span></NavLink>
      <button className="md:hidden font-bold px-3 py-2 rounded-full border border-ink/15" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? 'Close' : 'Menu'}</button>
      <div className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 right-0 bg-vanilla md:bg-transparent border-b md:border-0 border-ink/10 px-6 py-5 md:p-0 flex-col md:flex-row gap-5 md:gap-8 text-sm font-bold shadow-sm md:shadow-none`}>
        {links.map(([name, href]) => <NavLink key={name} to={href} onClick={() => setOpen(false)} className={({isActive}) => `${isActive ? 'text-indigo-muted' : ''} hover:text-indigo-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink`}>{name}</NavLink>)}
      </div>
    </div>
  </nav>;
};
