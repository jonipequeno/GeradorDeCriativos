import { templates } from '../../data/templates';

type TemplateSelectorProps = {
  value: string;
  onChange: (templateId: string) => void;
};

export function TemplateSelector({ value, onChange }: TemplateSelectorProps) {
  return (
    <div className="field-block">
      <label>Template</label>
      <div className="template-grid">
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => onChange(template.id)}
            className={`template-option ${value === template.id ? 'active' : ''}`}
          >
            <span className="template-dot" style={{ background: template.accent }} />
            <strong>{template.name}</strong>
            <small>{template.pill}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
