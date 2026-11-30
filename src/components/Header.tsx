"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FaGithub, FaLinkedin } from "react-icons/fa"

import NewsletterDialog from "@/components/NewsletterDialog"
import ThemeToggle from "@/components/ThemeToggle"

interface MenuItem {
  href: string
  label: string
}

interface SocialLink {
  href: string
  icon: React.ComponentType<{ className: string }>
  label: string
}

interface SparkleData {
  id: string
  style: React.CSSProperties
}

// Decorative only: the sparkles are emoji confetti, never text, so they're allowed to move.
function makeSparkle(id: string, width: number, height: number): SparkleData {
  const x = Math.random() * width
  const y = Math.random() * height
  return {
    id,
    style: {
      "--x": `${x}px`,
      "--y": `${y}px`,
      "--tx": `${x + (Math.random() * 60 - 30)}px`,
      "--ty": `${y - 80 - Math.random() * 40}px`,
      "--s": Math.random() * 0.7 + 0.7,
      "--r": `${Math.random() * 360}deg`,
      "--d": `${Math.random() * 0.6 + 0.8}s`,
    } as React.CSSProperties,
  }
}

function HamburgerIcon({ open }: { open: boolean }) {
  const bar = "block h-[2px] w-5 rounded-full bg-foreground transition-transform duration-300"
  return (
    <div className="flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
      <span className={`${bar} ${open ? "translate-y-[7px] rotate-45" : ""}`} />
      <span
        className={`block h-[2px] w-5 rounded-full bg-foreground transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
      />
      <span className={`${bar} ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
    </div>
  )
}

const Header: React.FC = () => {
  const pathname: string = usePathname()
  const isHome = pathname === "/"
  const [sparkles, setSparkles] = useState<SparkleData[]>([])
  const [logoSpin, setLogoSpin] = useState(0)
  const [tooltipReady, setTooltipReady] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [newsletterOpen, setNewsletterOpen] = useState(false)
  const buttonRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLUListElement>(null)

  // The nav tilts toward the cursor. vanilla-tilt is loaded lazily after first paint so it never
  // blocks loading, and skipped for reduced motion and touch devices.
  useEffect(() => {
    const el = tiltRef.current as (HTMLUListElement & { vanillaTilt?: { destroy: () => void } }) | null
    if (!el) return
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
    let cancelled = false
    import("vanilla-tilt").then(({ default: VanillaTilt }) => {
      if (!cancelled) VanillaTilt.init(el, { max: 5, speed: 400, glare: true, "max-glare": 0.05 })
    })
    return () => {
      cancelled = true
      el.vanillaTilt?.destroy()
    }
  }, [])

  useEffect(() => {
    setLogoSpin(0)
    setTooltipReady(false)
    setMobileOpen(false)
  }, [pathname])

  const menuItems: MenuItem[] = [
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/speaking", label: "Speaking" },
    { href: "/reviews", label: "Reviews" },
  ]

  const socialLinks: SocialLink[] = [
    { href: "https://github.com/bick", icon: FaGithub, label: "GitHub" },
    { href: "https://linkedin.com/in/bick", icon: FaLinkedin, label: "LinkedIn" },
  ]

  const linkClasses: string =
    "flex text-neutral-600 dark:text-[#9797a0] font-medium text-[15px] mx-2 md:mx-3 py-5 transition-colors duration-150 ease dark:mix-blend-exclusion hover:text-foreground hover:no-underline hover:opacity-100 hover:[text-shadow:rgba(255,255,255,0.85)_0_0_32px]"

  const createSparkles = (): void => {
    if (!buttonRef.current) return
    const buttonRect: DOMRect = buttonRef.current.getBoundingClientRect()
    const stamp = Date.now()
    setSparkles(
      Array.from({ length: 12 }, (_, i) => makeSparkle(`sparkle-${stamp}-${i}`, buttonRect.width, buttonRect.height))
    )
    setTimeout(() => setSparkles([]), 1500)
  }

  return (
    <>
      <header className="header fixed top-0 z-[9999] flex w-full items-center p-1 md:py-4">
        {/* Desktop nav */}
        <ul
          className="mx-auto hidden w-full items-center justify-center rounded-[10px] border border-foreground/20 bg-background/60 px-4 py-0.5 backdrop-blur-md dark:bg-[rgba(0,0,0,0.25)] md:flex md:max-w-fit"
          ref={tiltRef}
        >
          <li
            className="group relative mr-4"
            onMouseLeave={() => {
              if (!tooltipReady) setTooltipReady(true)
            }}
          >
            {isHome ? (
              <>
                <span
                  className={`${linkClasses} !mx-0 cursor-pointer select-none items-center !py-0 !text-3xl`}
                  style={{
                    transform: `rotate(${logoSpin}deg)`,
                    transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  onClick={() => setLogoSpin((prev) => prev + 720)}
                >
                  👻
                </span>
                {tooltipReady && (
                  <div className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-neutral-200 dark:text-black">
                    <div className="absolute -top-[6px] left-1/2 h-0 w-0 -translate-x-1/2 border-b-[6px] border-l-[6px] border-r-[6px] border-b-neutral-800 border-l-transparent border-r-transparent dark:border-b-neutral-200" />
                    Hello World!
                  </div>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/"
                  className={`${linkClasses} !mx-0 items-center !py-0 !text-3xl before:content-['👻'] hover:before:content-['🏠']`}
                />
                <div className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-neutral-200 dark:text-black">
                  <div className="absolute -top-[6px] left-1/2 h-0 w-0 -translate-x-1/2 border-b-[6px] border-l-[6px] border-r-[6px] border-b-neutral-800 border-l-transparent border-r-transparent dark:border-b-neutral-200" />
                  Go home
                </div>
              </>
            )}
          </li>

          {menuItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClasses}>
                {item.label}
              </Link>
            </li>
          ))}

          {socialLinks.map((social) => (
            <li key={social.href}>
              <Link
                href={social.href}
                target="_blank"
                rel="nofollow"
                aria-label={social.label}
                className={`${linkClasses} !py-0 !text-xl`}
              >
                <social.icon className="m-auto flex h-full" />
              </Link>
            </li>
          ))}

          <li>
            <ThemeToggle className={`${linkClasses} cursor-pointer !py-0`} />
          </li>

          <li className="relative">
            <div ref={buttonRef} className="relative">
              <button
                type="button"
                className="ease my-0 ml-2 flex items-center rounded-[10px] border-b-0 border-none bg-foreground/10 px-[14px] py-[7px] text-[15px] font-medium leading-5 text-foreground shadow-[inset_0_0_20px_rgba(255,255,255,0.15),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-200 hover:shadow-none"
                onClick={() => {
                  createSparkles()
                  setNewsletterOpen(true)
                }}
              >
                Subscribe
              </button>
              {sparkles.map((sparkle) => (
                <span key={sparkle.id} className="sparkle" style={sparkle.style} aria-hidden="true">
                  ✨
                </span>
              ))}
            </div>
          </li>
        </ul>

        {/* Mobile nav bar */}
        <div className="w-full overflow-hidden rounded-[10px] border border-foreground/20 bg-background/60 backdrop-blur-md dark:bg-[rgba(0,0,0,0.25)] md:hidden">
          <div className="flex items-center justify-between px-4 py-2.5">
            <Link href="/" className="text-3xl no-underline">
              👻
            </Link>
            <div className="flex items-center gap-5">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="nofollow"
                  aria-label={social.label}
                  className="text-neutral-600 no-underline transition-colors hover:text-foreground dark:text-foreground/50"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
              <ThemeToggle className="text-neutral-600 transition-colors hover:text-foreground dark:text-foreground/50" />
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="relative z-[10001] flex h-9 w-9 items-center justify-center"
                aria-label="Toggle menu"
              >
                <HamburgerIcon open={mobileOpen} />
              </button>
            </div>
          </div>

          {/* Slides open and closed: grid rows animate 0fr -> 1fr, so the height follows the content. */}
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
            inert={!mobileOpen}
          >
            <div className="overflow-hidden">
              <div className="px-4 pb-5 pt-3">
                <nav className="flex flex-col gap-1">
                  {menuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-3 text-lg font-medium text-foreground/80 no-underline transition-colors hover:bg-foreground/5 hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      setNewsletterOpen(true)
                    }}
                    className="inline-block rounded-lg bg-foreground/10 px-5 py-2.5 text-base font-medium text-foreground no-underline shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] transition-all hover:bg-foreground/20"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <NewsletterDialog open={newsletterOpen} onOpenChange={setNewsletterOpen} />
    </>
  )
}

export default Header
