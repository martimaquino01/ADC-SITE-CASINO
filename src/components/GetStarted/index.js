import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Section from '@site/src/components/Section';
import styles from './styles.module.css';

/** Chamada final: os dois comandos necessários para experimentar a aplicação. */
export default function GetStarted() {
  return (
    <Section
      title="Experimente em segundos"
      description="Não há nada para instalar além do Python. Abra um terminal na pasta do programa e execute:">
      <div className={styles.content}>
        <CodeBlock language="bash">
          {'cd "Programa - Gestão do Casino"\npython main.py'}
        </CodeBlock>
        <Link to="/docs/instalacao">Guia de instalação completo →</Link>
      </div>
    </Section>
  );
}
