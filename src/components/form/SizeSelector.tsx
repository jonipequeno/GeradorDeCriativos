import type { SizePreset } from '../../types/creative';

const sizes: Array<{ id: SizePreset; name: string; desc: string }> = [
  { id: 'square', name: '1080x1080', desc: 'Feed quadrado' },
  { id: 'portrait', name: '1080x1350', desc: 'Feed retrato' },
  { id: 'landscape', name: '1200x628', desc: 'Link / banner' },
];

type SizeSelectorProps = {
  value: SizePreset;
  onChange: (size: SizePreset) => void;
};

export function SizeSelector({ value, onChange }: SizeSelectorProps) {
  return (
    <div className="field-block">
      <label>Tamanho do criativo</label>
      <div className="size-grid">
        {sizes.map((size) => (
          <button
            key={size.id}
            type="button"
            onClick={() => onChange(size.id)}
            className={`size-option ${value === size.id ? 'active' : ''}`}
          >
            <strong>{size.name}</strong>
            <small>{size.desc}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
