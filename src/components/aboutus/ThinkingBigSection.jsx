import React from 'react';
import ServiceContent from '../services/ServiceContent';

const ThinkingBigSection = ({ data }) => {
  const sectionTitle = data?.title || "Thinking Big, Doing Things Differently.";

  const sectionParagraphs = data?.paragraphs?.length > 0
    ? data.paragraphs
    : [
        "At Colossal, we believe that success comes from a relentless focus on innovation and delivering unrivalled services. We strive to over-deliver on expectations through a customer-centric approach that gives our clients a competitive edge.",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      ];

  return (
    <div className="w-full bg-white">
      <ServiceContent 
        title={sectionTitle} 
        paragraphs={sectionParagraphs} 
      />
    </div>
  );
};

export default ThinkingBigSection;