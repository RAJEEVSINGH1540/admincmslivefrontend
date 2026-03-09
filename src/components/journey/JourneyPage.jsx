// src/components/journey/JourneyPage.jsx
import useJourneyPage from '../../hooks/useJourneyPage'
import ErrorState from '../ui/ErrorState'
import Loader from '../ui/Loader'
import JourneyTimeline from './JourneyTimeline'

const JourneyPage = () => {
  const { data, loading, error, refetch } = useJourneyPage()

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!data || !data.milestones || data.milestones.length === 0) return null

  return (
    <section id="journey" className="relative">
      <JourneyTimeline config={data.config} milestones={data.milestones} />
    </section>
  )
}

export default JourneyPage