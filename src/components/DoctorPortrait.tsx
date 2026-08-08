import React, { useState } from 'react';

interface DoctorPortraitProps {
  src?: string;
  alt: string;
  className?: string;
}

export const DoctorPortrait: React.FC<DoctorPortraitProps> = ({
  src = '/dr_kavita.jpg',
  alt,
  className = "w-full h-full object-cover object-top",
}) => {
  const [urlIndex, setUrlIndex] = useState(0);

  // List of real doctor photo URLs
  const photoUrls = [
    '/dr_kavita.jpg',
    src,
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=800'
  ].filter(Boolean) as string[];

  const currentUrl = photoUrls[urlIndex] || '/dr_kavita.jpg';

  const handleError = () => {
    if (urlIndex < photoUrls.length - 1) {
      setUrlIndex(prev => prev + 1);
    }
  };

  return (
    <img
      src={currentUrl}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
};
