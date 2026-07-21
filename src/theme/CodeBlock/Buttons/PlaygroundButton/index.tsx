import React, { useCallback, type ReactNode } from 'react';
import clsx from 'clsx';
import { useCodeBlockContext } from '@docusaurus/theme-common/internal';
import Button from '@theme/CodeBlock/Buttons/Button';
import styles from './styles.module.css';

export default function PlaygroundButton({ className }: { className?: string }): ReactNode {
  const {
    metadata: { code },
  } = useCodeBlockContext();

  const handleTryInPlayground = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('codinglife_playground_code', code);
      window.open('/java-online-compiler-by-coding-life', '_blank');
    }
  }, [code]);

  return (
    <Button
      aria-label="Try in Java Playground"
      title="Try in Java Playground"
      className={clsx(className, styles.playgroundButton)}
      onClick={handleTryInPlayground}
    >
      <span aria-hidden="true" style={{ fontSize: '0.8rem', lineHeight: 1 }}>▶</span>
      <span>Try in Java Playground</span>
    </Button>
  );
}
