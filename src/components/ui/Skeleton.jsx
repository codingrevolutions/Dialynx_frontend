import styles from './Skeleton.module.css';

export default function Skeleton({
  variant = 'text', // text, circle, rect
  width,
  height,
  className = '',
}) {
  const inlineStyle = {
    ...(width && { width }),
    ...(height && { height }),
  };

  return (
    <div
      className={`${styles.skeleton} ${styles[variant]} ${className}`}
      style={inlineStyle}
      aria-hidden="true"
    />
  );
}
