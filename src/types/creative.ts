export type SizePreset = 'square' | 'portrait' | 'landscape';

export type Template = {
  id: string;
  name: string;
  pill: string;
  headlinePrefix: string;
  accent: string;
  overlay: string;
};

export type CreativeData = {
  imageUrl: string;
  brand: string;
  headline: string;
  subheadline: string;
  cta: string;
  price: string;
  templateId: string;
  size: SizePreset;
};
