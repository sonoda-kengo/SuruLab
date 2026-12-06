import Head from 'next/head';
import Home from './index';
import styles from 'styles/design-preview.module.css';

export default function DesignPreview() {
  return (
    <div className={styles.preview}>
      <Head>
        <meta name='robots' content='noindex' />
      </Head>
      <Home />
    </div>
  );
}
