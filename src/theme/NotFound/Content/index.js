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
    <main className={clsx('container', styles.page, className)}>
      <code className={styles.message}>Invalid option.</code>
      <Heading as="h1">Página não encontrada</Heading>
      <p className={styles.text}>
        Esta página não existe ou mudou de sítio. Volte ao início ou procure na
        documentação.
      </p>
      <div className={styles.actions}>
        <Link className="button button--primary" to="/">
          Voltar ao início
        </Link>
        <Link to="/docs/intro">Documentação →</Link>
      </div>
    </main>
  );
}
