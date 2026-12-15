import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Hero from '@site/src/components/Hero';
import ModuleGrid from '@site/src/components/ModuleGrid';
import Highlights from '@site/src/components/Highlights';
import GetStarted from '@site/src/components/GetStarted';

// Página inicial: apresentação, módulos, pontos fortes e como começar
export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.tagline}
      description="Aplicação de consola em Python para gerir um casino: funcionários, clientes, jogos, mesas e finanças.">
      <Hero />
      <main>
        <ModuleGrid />
        <Highlights />
        <GetStarted />
      </main>
    </Layout>
  );
}
