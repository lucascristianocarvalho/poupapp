import styles from './typography.module.css';

const TAGS = {
  h1: 'h1',
  h2: 'h2',
  body: 'p',
};

export const Typography = ({ children, variant }) => {
  const Components = TAGS[variant] || 'p';
  const variantClass = styles[variant] || styles.p;
  return <Components className={variantClass}>{children}</Components>;
};
