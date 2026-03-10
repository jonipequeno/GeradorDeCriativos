import type { CreativeData, Template } from '../types/creative';
import { normalizeFilename } from './formatters';

const sizeMap = {
  square: { width: 1080, height: 1080 },
  portrait: { width: 1080, height: 1350 },
  landscape: { width: 1200, height: 628 },
} as const;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function downloadCreativeSvg(data: CreativeData, template: Template): void {
  const { width, height } = sizeMap[data.size];
  const safeBrand = escapeXml(data.brand || 'Sua Marca');
  const safeHeadline = escapeXml(data.headline || `${template.headlinePrefix} seu próximo anúncio`);
  const safeSubheadline = escapeXml(
    data.subheadline || 'Transforme uma imagem em um criativo pronto para campanha.',
  );
  const safeCta = escapeXml(data.cta || 'Saiba mais');
  const safePrice = escapeXml(data.price || '');
  const safeImageUrl = escapeXml(data.imageUrl);

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="overlay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgba(0,0,0,0.12)" />
        <stop offset="42%" stop-color="rgba(0,0,0,0.42)" />
        <stop offset="100%" stop-color="rgba(0,0,0,0.88)" />
      </linearGradient>
      <clipPath id="clip"><rect rx="32" ry="32" width="${width}" height="${height}" /></clipPath>
    </defs>
    <g clip-path="url(#clip)">
      <image href="${safeImageUrl}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />
      <rect width="${width}" height="${height}" fill="url(#overlay)" />
      <rect x="44" y="44" rx="999" ry="999" width="220" height="54" fill="#ffffff22" />
      <rect x="44" y="44" rx="999" ry="999" width="150" height="54" fill="#ffffff" opacity="0.18" />
      <text x="74" y="78" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${escapeXml(template.pill)}</text>
      <rect x="${width - 300}" y="44" rx="24" ry="24" width="220" height="96" fill="#ffffff" />
      <text x="${width - 270}" y="84" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#6b7280">Preço</text>
      <text x="${width - 270}" y="120" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#0f172a">${safePrice}</text>
      <text x="52" y="${height - 250}" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#ffffff">${safeBrand}</text>
      <foreignObject x="52" y="${height - 225}" width="${width - 104}" height="140">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,Helvetica,sans-serif;color:white;font-size:${data.size === 'landscape' ? 52 : 64}px;font-weight:900;line-height:1.0;">
          ${safeHeadline}
        </div>
      </foreignObject>
      <foreignObject x="52" y="${height - 120}" width="${width - 104}" height="70">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,Helvetica,sans-serif;color:#e5e7eb;font-size:${data.size === 'landscape' ? 24 : 28}px;line-height:1.25;">
          ${safeSubheadline}
        </div>
      </foreignObject>
      <rect x="52" y="${height - 60}" rx="22" ry="22" width="220" height="58" fill="#ffffff22" />
      <text x="90" y="${height - 22}" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${safeCta}</text>
    </g>
  </svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${normalizeFilename(data.headline || 'criativo')}-${data.size}.svg`;
  link.click();
  URL.revokeObjectURL(url);
}
