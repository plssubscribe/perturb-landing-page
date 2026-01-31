import { ReactNode } from 'react';

export interface LayoutProps {
  children: ReactNode;
}

export interface FeatureProps {
  title: string;
  description: string;
  visual: ReactNode;
  align: 'left' | 'right';
}

export interface PricingMetric {
  name: string;
  value: number;
  revenue: number;
}
