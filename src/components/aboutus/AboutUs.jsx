import React, { useEffect, useState } from "react";
import AtAGlance from "./AtAGlance";
import ThinkingBigSection from "./ThinkingBigSection";
import BusinessVerticals from "./BusinessVerticals";
import aboutUsApi from "../../api/aboutUsApi";

const AboutUs = () => {
  const [glanceData, setGlanceData] = useState(null);
  const [thinkingData, setThinkingData] = useState(null);
  const [verticalsData, setVerticalsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        const [glanceRes, thinkingRes, verticalsRes] = await Promise.all([
          aboutUsApi.getGlance(),
          aboutUsApi.getThinking(),
          aboutUsApi.getVerticals(),
        ]);
        setGlanceData(glanceRes.data);
        setThinkingData(thinkingRes.data);
        setVerticalsData(verticalsRes.data);
      } catch (err) {
        console.error("Failed to fetch about us data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <AtAGlance data={glanceData} />
      <ThinkingBigSection data={thinkingData} />
      <section>
        <BusinessVerticals data={verticalsData} />
      </section>
    </div>
  );
};

export default AboutUs;