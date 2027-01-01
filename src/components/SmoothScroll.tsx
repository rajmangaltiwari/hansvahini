'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Eased scrolling for the public site. Renders nothing.
 *
 * The admin panel keeps the browser's own scrolling: it is a place for working
 * through tables and forms, where easing only adds delay. Touch screens do too,
 * since they already glide, and Lenis itself stands down for reduced motion.
 */
export default function SmoothScroll() {
  const pathname = usePathname()

  // Restarted on every route, so momentum from one page never carries into the
  // next. It has to be a layout effect: Next scrolls the new page to the top in
  // the same commit, and an instance still alive after that would undo it.
  useLayoutEffect(() => {
    if (pathname.startsWith('/admin')) return

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      smoothKeyboard: true,
      stopInertiaOnNavigate: true,
      // Lets the comparison table and the pop-up form scroll inside themselves.
      allowNestedScroll: true,
      // Dialogs lock the page with `overflow: hidden` on the body, which stops
      // the browser scrolling but not Lenis, so it has to check for itself.
      virtualScroll: () => document.body.style.overflow !== 'hidden',
    })

    return () => lenis.destroy()
  }, [pathname])

  return null
}
