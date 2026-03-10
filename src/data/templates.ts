import type { Template } from '../types/creative';

export const templates: Template[] = [
  {
    id: 'promo',
    name: 'Promoção',
    pill: 'OFERTA',
    headlinePrefix: 'Aproveite',
    accent: 'linear-gradient(135deg, #ff7a18, #ff4d4d)',
    overlay: 'linear-gradient(180deg, rgba(0,0,0,.12) 0%, rgba(0,0,0,.42) 42%, rgba(0,0,0,.86) 100%)',
  },
  {
    id: 'elegant',
    name: 'Elegante',
    pill: 'DESTAQUE',
    headlinePrefix: 'Conheça',
    accent: 'linear-gradient(135deg, #1f2937, #0f172a)',
    overlay: 'linear-gradient(180deg, rgba(15,23,42,.08) 0%, rgba(15,23,42,.3) 40%, rgba(2,6,23,.88) 100%)',
  },
  {
    id: 'urgent',
    name: 'Urgência',
    pill: 'ÚLTIMAS UNIDADES',
    headlinePrefix: 'Garanta',
    accent: 'linear-gradient(135deg, #dc2626, #b91c1c)',
    overlay: 'linear-gradient(180deg, rgba(127,29,29,.1) 0%, rgba(127,29,29,.3) 40%, rgba(17,24,39,.9) 100%)',
  },
  {
    id: 'minimal',
    name: 'Minimalista',
    pill: 'NOVO',
    headlinePrefix: 'Descubra',
    accent: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    overlay: 'linear-gradient(180deg, rgba(14,165,233,.08) 0%, rgba(15,23,42,.2) 45%, rgba(2,6,23,.9) 100%)',
  },
];
