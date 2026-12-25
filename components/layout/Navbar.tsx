'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { SoundToggle } from '@/components/sound/SoundToggle'
import { Container } from '@/components/ui/primitives'
import { nav } from '@/lib/site'

export const Navbar = () => {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/95">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={close} aria-label="SAMKIEL home" className="-ml-1 rounded-md p-1">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SoundToggle />
          <Link
            href="/contact"
            className="hidden min-h-10 items-center rounded-full bg-accent px-5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </Container>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <Container className="pb-6 pt-2">
          <nav aria-label="Mobile">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link href={item.href} onClick={close} className="flex min-h-14 items-center text-lg text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/contact"
            onClick={close}
            className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-accent text-base font-medium text-bg"
          >
            Start a project
          </Link>
        </Container>
      </div>
    </header>
  )
}
