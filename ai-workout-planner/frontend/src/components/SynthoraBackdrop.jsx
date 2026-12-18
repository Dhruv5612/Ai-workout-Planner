import React, { useState, useEffect, useRef } from 'react';

/**
 * Global Synthora horizon glow, live video, & floor backdrop for inner pages.
 */
const SynthoraBackdrop = () => {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  return (
    <div className="synthora-global-backdrop" aria-hidden="true">
      <div className="synthora-global-floor" />
      <div className="synthora-global-glow">
        <video
          ref={videoRef}
          className={videoReady ? 'is-on' : ''}
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6ad9485f-ab40-444b-bd3c-40dcb9bd0e2f.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
        />
      </div>
    </div>
  );
};

export default SynthoraBackdrop;
