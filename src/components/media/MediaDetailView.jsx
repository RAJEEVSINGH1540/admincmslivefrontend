// MediaDetailView.jsx
import React, { useEffect, useState, useCallback } from "react";
import MediaBannerOverlayCard from "./MediaBannerOverlayCard";
import MediaArticleContent from "./MediaArticleContent";
import { mediaDetailApi } from "../../api/mediaDetailApi";

// Import your existing default images (kept exactly as before for fallback)
import defaultBannerImageUrl from '../../assets/project/project1.png';
import defaultCardImageUrl from '../../assets/media/media1.png';

const BASE_URL = "http://localhost:8080";

const MediaDetailView = ({ articleId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentId, setCurrentId] = useState(articleId);

  const getImageUrl = useCallback((url) => {
    if (!url) return null;
    if (url.startsWith("http") || url.startsWith("blob:") || url.startsWith("/src/") || url.startsWith("data:")) return url;
    return `${BASE_URL}${url}`;
  }, []);

  const fetchArticle = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await mediaDetailApi.getById(id);
      if (response.success && response.data) {
        setData(response.data);
        setCurrentId(id);
      } else {
        setError("Article not found");
      }
    } catch (err) {
      setError(err.message || "Failed to load article");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (currentId) {
      fetchArticle(currentId);
    } else {
      // If no articleId passed, fetch all active and load the first one
      const fetchFirst = async () => {
        setLoading(true);
        try {
          const response = await mediaDetailApi.getAllActive();
          if (response.success && response.data && response.data.length > 0) {
            const firstId = response.data[0].id;
            await fetchArticle(firstId);
          } else {
            setError("No articles found");
            setLoading(false);
          }
        } catch (err) {
          setError(err.message || "Failed to load articles");
          setLoading(false);
        }
      };
      fetchFirst();
    }
  }, []);

  // Called when user clicks on "Other News" item
  const handleOtherNewsClick = useCallback(
    (newsId) => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      fetchArticle(newsId);
    },
    [fetchArticle]
  );

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-white overflow-hidden flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#DE3143] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    // Fallback to default layout with no API data
    return (
      <div className="w-full min-h-screen bg-white overflow-hidden">
        <MediaBannerOverlayCard />
        <section>
          <MediaArticleContent />
        </section>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white overflow-hidden">
      
      {/* 1. Media Banner with Overlay Card */}
      <MediaBannerOverlayCard
        bannerImageUrl={getImageUrl(data.bannerImageUrl) || defaultBannerImageUrl}
        cardImageUrl={getImageUrl(data.cardImageUrl) || defaultCardImageUrl}
        cardDate={data.cardDate}
        cardDescription={data.cardDescription}
      />

      <section>
        <MediaArticleContent
          articleTitle={data.articleTitle}
          paragraphs={data.articleParagraphs}
          contentImageUrl={getImageUrl(data.contentImageUrl) || "https://picsum.photos/1000/500?random=1"}
          imageBelowParagraphs={data.imageBelowParagraphs}
          articleDate={data.articleDate}
          otherNews={data.otherNews}
          onOtherNewsClick={handleOtherNewsClick}
        />
      </section>

    </div>
  );
};

export default MediaDetailView;