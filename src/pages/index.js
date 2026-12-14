import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

// Página inicial (versão provisória)
export default function Home() {
  return (
    <Layout title="Início">
      <main className="container margin-vert--xl">
        <h1>Gestão do Casino</h1>
        <p>Todo o casino, numa só consola.</p>
        <Link className="button button--primary" to="/docs/intro">
          Ler a documentação
        </Link>
      </main>
    </Layout>
  );
}
