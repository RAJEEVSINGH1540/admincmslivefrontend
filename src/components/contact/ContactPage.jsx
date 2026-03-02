import useContactPage from '../../hooks/useContactPage'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import HeroCrawler from './HeroCrawler'
import LocationSection from './LocationSection'
import ContentImageSection from './ContentImageSection'
import ContactFormSection from './ContactFormSection'

const ContactPage = () => {
  const { data, loading, error, refetch } = useContactPage()

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!data) return null

  return (
    <section id="contact">
      {/* Hero Crawler */}
      {data.heroImages?.length > 0 && (
        <HeroCrawler
          images={data.heroImages}
          heading1={data.heroHeading1}
          heading2={data.heroHeading2}
        />
      )}

      {/* Locations */}
      {data.locations?.length > 0 && (
        <LocationSection locations={data.locations} />
      )}

      {/* Content Image + Quote */}
      {(data.contentImage || data.welcomeQuote1) && (
        <ContentImageSection
          image={data.contentImage}
          quote1={data.welcomeQuote1}
          quote2={data.welcomeQuote2}
        />
      )}

      {/* Contact Form */}
      {data.formFields?.length > 0 && (
        <ContactFormSection
          heading={data.formHeading}
          fields={data.formFields}
          topicOptions={data.topicOptions}
        />
      )}
    </section>
  )
}

export default ContactPage