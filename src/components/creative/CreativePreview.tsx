import { Download } from 'lucide-react';
import type { CreativeData, Template } from '../../types/creative';
import { CreativeCard } from './CreativeCard';

type CreativePreviewProps = {
  creative: CreativeData;
  template: Template;
  isUrlValid: boolean;
  onDownload: () => void;
};

export function CreativePreview({ creative, template, isUrlValid, onDownload }: CreativePreviewProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Preview principal</h2>
          <p>Visualize o criativo final com o tamanho selecionado.</p>
        </div>
        <button className="primary-button" type="button" onClick={onDownload}>
          <Download size={16} />
          Baixar SVG
        </button>
      </div>

      {!isUrlValid ? (
        <div className="alert-warning">
          A URL informada parece inválida. Use um link completo começando com http:// ou https://.
        </div>
      ) : null}

      <div className="preview-center">
        <CreativeCard creative={creative} template={template} />
      </div>
    </section>
  );
}
