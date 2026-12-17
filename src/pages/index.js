import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import styles from './index.module.css';

// Menu principal, tal como a aplicação o mostra ao administrador
const MAIN_MENU = `====================================================
  CASINO MANAGEMENT SYSTEM - Administrator (admin)
====================================================
  1. Employees and access control
  2. Customers and players
  3. Games and tables
  4. Finance and reports
  5. Change my password
  0. Logout and exit
Choose an option:`;

// Os quatro módulos da aplicação, com a página de documentação de cada um
const MODULES = [
  {
    title: 'Funcionários e acessos',
    description: 'Funcionários, funções e permissões. Cada pessoa vê apenas o que a sua função permite.',
    to: '/docs/modulos/funcionarios',
  },
  {
    title: 'Clientes e jogadores',
    description: 'Ficha de cada jogador com validação de NIF e idade, estado da conta, saldo e histórico.',
    to: '/docs/modulos/clientes',
  },
  {
    title: 'Jogos e mesas',
    description: 'Jogos com limites de aposta, mesas com croupier e sessões com registo de cada aposta.',
    to: '/docs/modulos/jogos-e-mesas',
  },
  {
    title: 'Finanças e relatórios',
    description: 'Depósitos, fichas e despesas, com relatórios por período prontos a guardar em ficheiro.',
    to: '/docs/modulos/financas-e-relatorios',
  },
];

// Pontos fortes da aplicação
const FEATURES = [
  {
    title: 'Zero dependências',
    description: 'Só a biblioteca padrão do Python. Se o Python está instalado, a aplicação funciona.',
  },
  {
    title: 'Acesso por função',
    description: 'Administrador, gerente, funcionário e croupier, cada um com os seus menus.',
  },
  {
    title: 'Palavras-passe protegidas',
    description: 'Guardadas com PBKDF2-SHA256 e salt aleatório. Nunca em texto simples.',
  },
  {
    title: 'Dados consistentes',
    description: 'Todos os campos são validados e cada operação é gravada por inteiro, ou não é gravada.',
  },
];

/** Lista em duas colunas: título (com link opcional) e descrição. */
function ItemList({items}) {
  return (
    <ul className={styles.grid}>
      {items.map(({title, description, to}) => (
        <li key={title} className={styles.item}>
          <h3>{to ? <Link to={to}>{title}</Link> : title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

// Página inicial: apresentação, módulos, pontos fortes e como experimentar
export default function Home() {
  return (
    <Layout
      title="Todo o casino, numa só consola"
      description="Aplicação de consola em Python para gerir um casino: funcionários, clientes, jogos, mesas e finanças.">
      <main className={styles.page}>
        <header>
          <p className={styles.kicker}>Python · SQLite · Consola</p>
          <h1 className={styles.title}>Todo o casino, numa só consola.</h1>
          <p className={styles.lead}>
            Clientes, funcionários, mesas de jogo e finanças geridos a partir do
            terminal, com controlo de acessos por função e relatórios em segundos.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary" to="/docs/instalacao">
              Começar
            </Link>
            <Link to="/docs/intro">Ler a documentação</Link>
          </div>
          <CodeBlock language="text" title="python main.py">
            {MAIN_MENU}
          </CodeBlock>
        </header>

        <section className={styles.section}>
          <h2>Quatro módulos, um só programa</h2>
          <p>Cada área do casino tem o seu módulo, com as operações de criar, consultar, editar e remover.</p>
          <ItemList items={MODULES} />
        </section>

        <section className={styles.section}>
          <h2>Simples por fora, sólida por dentro</h2>
          <ItemList items={FEATURES} />
        </section>

        <section className={styles.section}>
          <h2>Experimente</h2>
          <p>Não há nada para instalar além do Python 3. Na pasta do programa, execute:</p>
          <CodeBlock language="bash">
            {'cd "Programa - Gestão do Casino"\npython main.py'}
          </CodeBlock>
          <p>
            Entre com <code>admin</code> / <code>admin123</code> e altere a
            palavra-passe no primeiro acesso. Os passos completos estão
            no <Link to="/docs/instalacao">guia de instalação</Link>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
