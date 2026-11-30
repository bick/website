"use client"

import React from "react"

import Hero from "@/components/Hero"
import ReviewsTable from "./ReviewsTable"

export default function ReviewsPage() {
  return (
    <>
      <Hero
        title="Reviews"
        subtitle="Things I've rated out of five stars, on Dave Meltzer's scale. Just my opinion."
        gradient="green"
      />
      <ReviewsTable />
    </>
  )
}
