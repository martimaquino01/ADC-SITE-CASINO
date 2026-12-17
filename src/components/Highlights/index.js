import Section from '@site/src/components/Section';
import styles from './styles.module.css';

// Pontos fortes da aplicação
const HIGHLIGHTS = [
  {
    title: 'Zero dependências',
    description:
      'Só a biblioteca padrão do Python. Se o Python está instalado, a aplicação funciona.',
  },
  {
    title: 'Acesso por função',
    description:
      'Administrador, gerente, funcionário e croupier — cada um com os seus menus e permissões.',
  },
  {
    title: 'Dados consistentes',
    description:
      'Validação de todos os campos e operações atómicas no SQLite. Nada fica gravado a meio.',
  },
];

/** Três colunas com os pontos fortes da aplicação. */
export default function Highlights() {
  return (
    <Section title="Simples por fora, sólida por dentro" muted>
      <div className={styles.grid}>
        {HIGHLIGHTS.map(({title, description}) => (
          <div key={title} className={styles.item}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
