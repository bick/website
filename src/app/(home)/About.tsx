"use client"

import Link from "next/link"

export default function About() {
  return (
    <section className="about">
      <div className="container">
        <div className="section">
          <h2 className="label">About</h2>
          <p className="max-w-[620px]">
            I&apos;ve been writing software for over 15 years, starting as a teenager. These days I&apos;m a Senior
            Engineering Manager at Imprint. I also run Weekend Labs, a small product consultancy.
          </p>
          <Link href="/about" className="portfolio-item more-link">
            About me
          </Link>
        </div>
      </div>
    </section>
  )
}
