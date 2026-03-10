import { WandSparkles } from 'lucide-react';

type HeaderProps = {
  onRandomize: () => void;
};

export function Header({ onRandomize }: HeaderProps) {
  return (
    <header className="hero-card header-row">
      <div>
        <div className="eyebrow">Gerador de criativos para anúncios</div>
        <h1>Crie anúncios a partir de uma imagem da internet</h1>
        <p className="hero-text">
          Cole a URL de uma imagem, personalize a copy e gere variações visuais para campanhas,
          afiliados, testes rápidos e divulgação de ofertas.
        </p>
      </div>

      <button className="primary-button" onClick={onRandomize} type="button">
        <WandSparkles size={18} />
        Gerar copy automática
      </button>
    </header>
  );
}
