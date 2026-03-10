const options = [
  {
    headline: 'Oferta que vende no primeiro olhar',
    subheadline: 'Visual forte, mensagem clara e CTA direto para aumentar conversão.',
    cta: 'Quero agora',
  },
  {
    headline: 'Seu produto com cara de campanha profissional',
    subheadline: 'Teste variações visuais rapidamente usando a mesma imagem base.',
    cta: 'Ver oferta',
  },
  {
    headline: 'Criativo pronto em poucos segundos',
    subheadline: 'Ideal para campanhas de Meta Ads, afiliados e validações rápidas.',
    cta: 'Testar anúncio',
  },
  {
    headline: 'Anúncio bonito, direto e com cara de venda',
    subheadline: 'Transforme uma imagem simples em peça comercial com copy persuasiva.',
    cta: 'Comprar agora',
  },
];

export function getRandomCopy() {
  return options[Math.floor(Math.random() * options.length)];
}
