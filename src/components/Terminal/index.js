import styles from './styles.module.css';

/**
 * Janela de terminal para mostrar o output real da aplicação.
 * Se houver `prompt`, aparece na última linha seguido de um cursor a piscar.
 */
export default function Terminal({title, prompt, children}) {
  return (
    <figure className={styles.terminal}>
      <figcaption className={styles.bar}>
        <span className={styles.dots} aria-hidden="true" />
        {title}
      </figcaption>
      <pre className={styles.screen}>
        {children}
        {prompt && (
          <>
            {'\n'}
            {prompt}
            <span className={styles.cursor} aria-hidden="true" />
          </>
        )}
      </pre>
    </figure>
  );
}
