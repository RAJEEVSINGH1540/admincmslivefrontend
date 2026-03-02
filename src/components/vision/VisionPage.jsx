// src/components/vision/VisionPage.jsx
import { useState, useEffect } from 'react'
import { visionApi } from '../../api/visionApi'
import VisionHero from './VisionHero'
import VisionMission from './VisionMission'
import CoreValues from './CoreValues'
import VisionTimeline from './VisionTimeline'
import VisionStats from './VisionStats'
import VisionCommitment from './VisionCommitment'
import VisionCTA from './VisionCTA'

export default function VisionPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const result = await visionApi.get()
      setData(result)
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <section id="vision" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-gray-200 border-t-redrose-600 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Loading...</p>
        </div>
      </section>
    )
  }

  if (!data) return null

  return (
    <section id="vision">
      <VisionHero data={data} />
      <VisionMission data={data} />
      <CoreValues data={data} />
      <VisionTimeline data={data} />
      <VisionStats data={data} />
      <VisionCommitment data={data} />
      <VisionCTA data={data} />
    </section>
  )
}