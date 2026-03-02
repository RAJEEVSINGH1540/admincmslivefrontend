import useAboutPage from '../../hooks/useAboutPage'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import HeroBanner from './HeroBanner'
import QuoteBanner from './QuoteBanner'
import FeatureImage from './FeatureImage'
import BulletSection from './BulletSection'

const AboutPage = () => {
  const { data, loading, error, refetch } = useAboutPage()

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!data) return null

  const sections = data.sections || []

  return (
    <div className="w-full">
      <HeroBanner data={data.banner} />
      <QuoteBanner data={data.contentImage} />
      <FeatureImage data={data.featureImage} />
      {sections.map((section, index) => (
        <BulletSection key={section.sectionKey} data={section} index={index} />
      ))}
    </div>
  )
}

export default AboutPage