import clsx from 'clsx';
import styles from './styles.module.css';

/**
 * Secção da página inicial com título e descrição opcional.
 * `muted` usa a cor de superfície como fundo, para alternar o ritmo da página.
 */
export default function Section({title, description, muted = false, children}) {
  return (
    <section className={clsx(styles.section, muted && styles.muted)}>
      <div className="container">
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
