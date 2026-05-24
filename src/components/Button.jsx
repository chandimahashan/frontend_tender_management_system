import React from 'react';
import './Button.css';

/**
 * Shared button component.
 *
 * Props:
 *   variant  – 'primary' | 'ghost' | 'danger' | 'icon'  (default: 'primary')
 *   size     – 'sm' | 'md' | 'lg'                       (default: 'md')
 *   loading  – shows spinner and disables the button     (default: false)
 *   disabled – disables the button                       (default: false)
 *   type     – native button type                        (default: 'button')
 *   className – extra CSS classes
 *   All other native <button> props are forwarded.
 */
export default function Button({
  children,
  variant = 'primary',
  size,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = [
    'btn',
    `btn-${variant}`,
    size && `btn-${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={cls}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
