import { useState } from 'react';
import styles from './Input.module.css';

export default function Input({
  label,
  error,
  id,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = props.value !== undefined && props.value !== '';

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={`${styles.wrapper} ${focused ? styles.focused : ''} ${error ? styles.error : ''} ${hasValue ? styles.hasValue : ''}`}>
        <input
          id={id}
          className={styles.input}
          placeholder=" "
          onFocus={(e) => {
            setFocused(true);
            if (props.onFocus) props.onFocus(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            if (props.onBlur) props.onBlur(e);
          }}
          {...props}
        />
        {label ? (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        ) : null}
      </div>
      {error ? (
        <span className={styles.errorMessage} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
