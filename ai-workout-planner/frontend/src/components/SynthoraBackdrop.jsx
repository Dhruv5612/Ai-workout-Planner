import React from 'react';

/**
 * Global Synthora horizon glow & floor backdrop for inner pages.
 */
const SynthoraBackdrop = () => {
  return (
    <div className="synthora-global-backdrop" aria-hidden="true">
      <div className="synthora-global-floor" />
      <div className="synthora-global-glow" />
    </div>
  );
};

export default SynthoraBackdrop;
