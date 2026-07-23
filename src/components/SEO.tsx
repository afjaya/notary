import React from 'react';
import { useSEO, SEOProps } from '../hooks/useSEO';

export type { SEOProps };

export const SEO: React.FC<SEOProps> = (props) => {
  useSEO(props);
  return null;
};

