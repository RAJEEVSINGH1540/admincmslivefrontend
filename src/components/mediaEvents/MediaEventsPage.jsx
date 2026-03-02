// src/components/mediaEvents/MediaEventsPage.jsx
import { useState, useEffect } from 'react'
import { mediaEventsApi } from '../../api/mediaEventsApi'
import MEHero from './MEHero'
import PressReleases from './PressReleases'
import EventsSection from './EventsSection'
import AwardsSection from './AwardsSection'
import CoverageSection from './CoverageSection'
import NewsletterCTA from './NewsletterCTA'

export default function MediaEventsPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    mediaEventsApi.get().then(d => { setData(d); setLoading(false) })
  }, [])

  if (loading) return <section id="media-events" className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-3 border-gray-200 border-t-redrose-600 rounded-full animate-spin" /></section>
  if (!data) return null

  return (
    <section id="media-events">
      <MEHero data={data} />
      <PressReleases data={data} />
      <EventsSection data={data} />
      <AwardsSection data={data} />
      <CoverageSection data={data} />
      <NewsletterCTA data={data} />
    </section>
  )
}