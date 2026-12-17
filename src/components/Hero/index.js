import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Terminal from '@site/src/components/Terminal';
import styles from './styles.module.css';

// Menu principal, tal como a aplicação o mostra ao administrador
const MAIN_MENU = `====================================================
  CASINO MANAGEMENT SYSTEM - Administrator (admin)
====================================================
  1. Employees and access control
  2. Customers and players
  3. Games and tables
  4. Finance and reports
  5. Change my password
  0. Logout and exit`;

/** Topo da página inicial: mensagem principal e terminal com a aplicação. */
export default function Hero() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.grid)}>
        <div>
          <p className={styles.eyebrow}>Python · SQLite · Consola</p>
          <h1 className={styles.title}>{siteConfig.tagline}</h1>
          <p className={styles.lead}>
            Clientes, funcionários, mesas de jogo e finanças geridos a partir do
            terminal — com controlo de acessos por função e relatórios em
            segundos.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/instalacao">
              Começar
            </Link>
            <Link className={styles.link} to="/docs/intro">
              Ler a documentação →
            </Link>
          </div>
        </div>
        <Terminal title="python main.py" prompt="Choose an option: ">
          {MAIN_MENU}
        </Terminal>
      </div>
    </header>
  );
}
