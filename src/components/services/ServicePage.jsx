import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ServiceContent from './ServiceContent';
import BannerImage from './BannerImage';
import serviceApi from '../../api/serviceApi';

const ServicePage = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchService = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await serviceApi.getById(id);
        setService(data);
      } catch (err) {
        setError('Service not found!');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error || !service) return <h2>Service not found!</h2>;

  return (
    <div key={service.serviceId}>
      <BannerImage imageUrl={serviceApi.getImageUrl(service.imageUrl)} />

      <ServiceContent
        title={service.title}
        paragraphs={service.paragraphs}
      />
    </div>
  );
};

export default ServicePage;