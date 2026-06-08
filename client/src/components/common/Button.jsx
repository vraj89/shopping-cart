const Button = ({ children, variant = 'primary', icon, className = '', ...props }) => {
  const baseClass = icon ? 'btn btn-icon' : 'btn';
  const variantClass = variant === 'primary' ? 'btn-primary' : variant === 'danger' ? 'btn-danger' : '';
  
  return (
    <button className={`${baseClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
