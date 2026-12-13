import React from 'react';
import ParticleField from './ParticleField';

/** Fixed, non-interactive decorative layers: aurora blobs, masked grid, 3D particles, vignette. */
const Background = () => (
  <div className="background" aria-hidden="true">
    <div className="aurora">
      <i />
      <i />
      <i />
    </div>
    <div className="bg-grid" />
    <ParticleField />
    <div className="bg-vignette" />
  </div>
);

export default Background;
