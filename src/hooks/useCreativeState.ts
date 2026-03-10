import { useMemo, useState } from 'react';
import type { CreativeData } from '../types/creative';
import { templates } from '../data/templates';
import { fallbackImage } from '../lib/image-utils';
import { getRandomCopy } from './useRandomCopy';

const initialState: CreativeData = {
  imageUrl: fallbackImage,
  brand: 'Movili Ads',
  headline: 'Produto que chama atenção na hora',
  subheadline: 'Crie peças bonitas para anúncio usando apenas a URL de uma imagem da internet.',
  cta: 'Comprar agora',
  price: 'R$ 79,90',
  templateId: 'promo',
  size: 'square',
};

export function useCreativeState() {
  const [creative, setCreative] = useState<CreativeData>(initialState);

  const activeTemplate = useMemo(
    () => templates.find((item) => item.id === creative.templateId) ?? templates[0],
    [creative.templateId],
  );

  const updateField = <K extends keyof CreativeData>(field: K, value: CreativeData[K]) => {
    setCreative((current) => ({ ...current, [field]: value }));
  };

  const randomizeCopy = () => {
    const result = getRandomCopy();
    setCreative((current) => ({ ...current, ...result }));
  };

  const resetCreative = () => setCreative(initialState);

  return {
    creative,
    activeTemplate,
    updateField,
    randomizeCopy,
    resetCreative,
  };
}
