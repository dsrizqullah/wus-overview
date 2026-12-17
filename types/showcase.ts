export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'zoom';

export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  screenshotSrc: string;
  screenshotAlt: string;
  urlLabel: string;
  deviceType: 'desktop' | 'mobile';
}

export interface SecurityStep {
  step: string;
  title: string;
  detail: string;
  statusTag: string;
}