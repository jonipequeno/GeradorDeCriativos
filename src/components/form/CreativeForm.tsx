import { RefreshCcw } from 'lucide-react';
import type { CreativeData, SizePreset } from '../../types/creative';
import { TemplateSelector } from './TemplateSelector';
import { SizeSelector } from './SizeSelector';

type CreativeFormProps = {
  creative: CreativeData;
  onChange: <K extends keyof CreativeData>(field: K, value: CreativeData[K]) => void;
  onReset: () => void;
};

export function CreativeForm({ creative, onChange, onReset }: CreativeFormProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Configurações do criativo</h2>
          <p>Preencha os dados abaixo e acompanhe o preview em tempo real.</p>
        </div>
        <button className="secondary-button" type="button" onClick={onReset}>
          <RefreshCcw size={16} />
          Resetar
        </button>
      </div>

      <div className="form-grid">
        <div className="field-block full-width">
          <label htmlFor="imageUrl">URL da imagem</label>
          <input
            id="imageUrl"
            type="url"
            value={creative.imageUrl}
            onChange={(event) => onChange('imageUrl', event.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="field-block">
          <label htmlFor="brand">Marca</label>
          <input
            id="brand"
            value={creative.brand}
            onChange={(event) => onChange('brand', event.target.value)}
            placeholder="Sua marca"
          />
        </div>

        <div className="field-block">
          <label htmlFor="price">Preço</label>
          <input
            id="price"
            value={creative.price}
            onChange={(event) => onChange('price', event.target.value)}
            placeholder="R$ 79,90"
          />
        </div>

        <div className="field-block full-width">
          <label htmlFor="headline">Headline</label>
          <textarea
            id="headline"
            rows={3}
            value={creative.headline}
            onChange={(event) => onChange('headline', event.target.value)}
            placeholder="Escreva uma headline forte"
          />
        </div>

        <div className="field-block full-width">
          <label htmlFor="subheadline">Subheadline</label>
          <textarea
            id="subheadline"
            rows={4}
            value={creative.subheadline}
            onChange={(event) => onChange('subheadline', event.target.value)}
            placeholder="Escreva uma descrição curta e comercial"
          />
        </div>

        <div className="field-block full-width">
          <label htmlFor="cta">CTA</label>
          <input
            id="cta"
            value={creative.cta}
            onChange={(event) => onChange('cta', event.target.value)}
            placeholder="Comprar agora"
          />
        </div>
      </div>

      <TemplateSelector value={creative.templateId} onChange={(id) => onChange('templateId', id)} />
      <SizeSelector value={creative.size} onChange={(size: SizePreset) => onChange('size', size)} />
    </section>
  );
}
