export default function Icon({ name, className = '', size = 24, fill = 0, ...rest }) {
  const style = {
    fontSize: typeof size === 'number' ? `${size}px` : size,
    fontVariationSettings: `'opsz' ${typeof size === 'number' ? size : 24}, 'wght' 300, 'FILL' ${fill}, 'GRAD' 0`,
  };
  return (
    <span aria-hidden="true" className={`material-symbols-outlined select-none ${className}`} style={style} {...rest}>
      {name}
    </span>
  );
}
