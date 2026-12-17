import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

/**
 * Página 404 personalizada (swizzle de NotFound/Content).
 * Mostra a mesma mensagem que a aplicação dá quando se escolhe uma opção inválida.
 */
export default function NotFoundContent({className}) {
  return (
    <main className={clsx('container margin-vert--xl', styles.page, className)}>
      <Heading as="h1">Página não encontrada</Heading>
      <p>
        <code>Invalid option.</code> Esta página não existe ou mudou de sítio.
      </p>
      <p>
        <Link to="/">Voltar ao início</Link> · <Link to="/docs/intro">Documentação</Link>
      </p>
    </main>
  );
}
