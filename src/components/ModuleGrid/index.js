import Link from '@docusaurus/Link';
import Section from '@site/src/components/Section';
import styles from './styles.module.css';

// Os quatro módulos do menu principal, com a página de documentação de cada um
const MODULES = [
  {
    title: 'Funcionários e acessos',
    description:
      'Funcionários, funções e permissões. Cada pessoa vê apenas o que a sua função permite.',
    to: '/docs/modulos/funcionarios',
  },
  {
    title: 'Clientes e jogadores',
    description:
      'Ficha de cada jogador com validação de NIF e idade, estados de conta, saldo e histórico.',
    to: '/docs/modulos/clientes',
  },
  {
    title: 'Jogos e mesas',
    description:
      'Jogos com limites de aposta, mesas com croupier e sessões com registo de apostas.',
    to: '/docs/modulos/jogos-e-mesas',
  },
  {
    title: 'Finanças e relatórios',
    description:
      'Depósitos, fichas e despesas. Relatórios por período, prontos a guardar em ficheiro.',
    to: '/docs/modulos/financas-e-relatorios',
  },
];

/** Grelha com um cartão por módulo da aplicação. */
export default function ModuleGrid() {
  return (
    <Section
      title="Quatro módulos, um só programa"
      description="Cada área do casino tem o seu módulo, com todas as operações de criar, consultar, editar e remover.">
      <div className={styles.grid}>
        {MODULES.map(({title, description, to}, index) => (
          <Link key={to} to={to} className={styles.card}>
            {/* numeração 01, 02, ... */}
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
