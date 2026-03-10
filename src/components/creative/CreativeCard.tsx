import type { CreativeData, Template } from '../../types/creative';
import { fallbackImage } from '../../lib/image-utils';

type CreativeCardProps = {
  creative: CreativeData;
  template: Template;
  compact?: boolean;
};

const sizeClassMap = {
  square: 'creative-square',
  portrait: 'creative-portrait',
  landscape: 'creative-landscape',
};

export function CreativeCard({ creative, template, compact = false }: CreativeCardProps) {
  return (
    <article
      className={`creative-card ${sizeClassMap[creative.size]} ${compact ? 'compact' : ''}`}
      style={{ ['--creative-overlay' as string]: template.overlay }}
    >
      <img
        src={creative.imageUrl || fallbackImage}
        alt="Produto do anúncio"
        className="creative-image"
        loading="eager"
        referrerPolicy="no-referrer"
        onError={(event) => {
          event.currentTarget.src = fallbackImage;
        }}
      />

      <div className="creative-overlay" />

      <div className="creative-top-row">
        <span className="tag-pill" style={{ background: template.accent }}>
          {template.pill}
        </span>
        <span className="brand-pill">{creative.brand || 'Sua Marca'}</span>
      </div>

      {creative.price ? (
        <div className="price-badge">
          <small>Preço</small>
          <strong>{creative.price}</strong>
        </div>
      ) : null}

      <div className="creative-content">
        <div className="creative-brand-label">{creative.brand || 'Sua Marca'}</div>
        <h3>{creative.headline || `${template.headlinePrefix} seu próximo anúncio`}</h3>
        <p>
          {creative.subheadline ||
            'Transforme uma imagem em um criativo pronto para campanha.'}
        </p>

        <div className="creative-footer-row">
          <span className="cta-pill">{creative.cta || 'Saiba mais'}</span>
          <span className="ready-label">Criativo pronto</span>
        </div>
      </div>
    </article>
  );
}
