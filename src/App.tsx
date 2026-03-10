import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { CreativeForm } from './components/form/CreativeForm';
import { CreativePreview } from './components/creative/CreativePreview';
import { CreativeVariations } from './components/creative/CreativeVariations';
import { useCreativeState } from './hooks/useCreativeState';
import { isValidImageUrl } from './lib/validators';
import { downloadCreativeSvg } from './lib/download-card';
import { templates } from './data/templates';

export default function App() {
  const { creative, activeTemplate, updateField, randomizeCopy, resetCreative } = useCreativeState();

  const validUrl = isValidImageUrl(creative.imageUrl);

  const handleDownload = (templateId?: string) => {
    const template = templates.find((item) => item.id === (templateId ?? creative.templateId)) ?? activeTemplate;
    downloadCreativeSvg({ ...creative, templateId: template.id }, template);
  };

  return (
    <main className="app-shell">
      <div className="container">
        <Header onRandomize={randomizeCopy} />

        <section className="content-grid">
          <CreativeForm creative={creative} onChange={updateField} onReset={resetCreative} />
          <CreativePreview
            creative={creative}
            template={activeTemplate}
            isUrlValid={validUrl}
            onDownload={() => handleDownload()}
          />
        </section>

        <CreativeVariations creative={creative} onDownload={handleDownload} />
        <Footer />
      </div>
    </main>
  );
}
