"use client"

import Image from "next/image"
import Link from "next/link"

import ResumeTable from "./ResumeTable"

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-40">
        <div className="backdrop-fade-in absolute inset-0 bg-gradient-to-br from-purple-100 via-background to-indigo-100/70 dark:from-purple-950/80 dark:to-indigo-950/50" />

        <div className="backdrop-fade-in absolute inset-0 opacity-30 mix-blend-overlay">
          <svg className="h-full w-full">
            <filter id="grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="bubble-float bubble-float-about">
            <Image
              src="/static/background.svg"
              alt="Background decoration"
              fill
              className="object-contain opacity-60"
              priority
            />
          </div>
        </div>

        <div className="container relative z-10">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-16">
            <div className="media-in flex-shrink-0">
              <div className="relative h-48 w-48 overflow-hidden border md:h-56 md:w-56">
                <Image src="/static/owen2026.jpeg" alt="Owen Bick" fill className="object-cover" priority />
              </div>
            </div>

            <div className="text-center md:text-left">
              <h1 className="page-title">Owen Bick</h1>
              <p className="label mt-3">Senior Engineering Manager &middot; Austin</p>
              <p className="mt-6 max-w-xl">
                I&apos;ve been writing software for over 15 years. I&apos;m self-taught: I started as a teenager, built
                a lot of WordPress sites, and worked my way to React and TypeScript. Over time I moved from writing the
                code to leading the people who write it.
              </p>
              <p className="mt-4 max-w-xl">
                Today I&apos;m a Senior Engineering Manager at Imprint, on the Member Experience team. Before Imprint I
                managed engineering at Smile Doctors, where my team owned booking, payments, and mobile. I also run
                Weekend Labs, a small product consultancy.
              </p>
              <div className="flex justify-center gap-5 md:justify-start">
                <Link href="/contact" className="portfolio-item more-link">
                  Contact
                </Link>
                <Link href="https://linkedin.com/in/bick" target="_blank" className="portfolio-item more-link">
                  LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      <ResumeTable />
    </>
  )
}
