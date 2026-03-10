import { Download } from 'lucide-react';
import { templates } from '../../data/templates';
import type { CreativeData } from '../../types/creative';
import { CreativeCard } from './CreativeCard';

type CreativeVariationsProps = {
  creative: CreativeData;
  onDownload: (templateId: string) => void;
};

export function CreativeVariations({ creative, onDownload }: CreativeVariationsProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Variações rápidas</h2>
          <p>Baixe outras versões visuais da mesma copy para testar em campanhas.</p>
        </div>
      </div>

      <div className="variations-grid">
        {templates.map((template) => (
          <div className="variation-item" key={template.id}>
            <CreativeCard creative={{ ...creative, templateId: template.id }} template={template} compact />
            <button className="secondary-button stretch" type="button" onClick={() => onDownload(template.id)}>
              <Download size={16} />
              Baixar {template.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
