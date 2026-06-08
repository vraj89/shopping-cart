const Badge = ({ children, type = 'default' }) => {
  const badgeStyle = {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    backgroundColor: type === 'warning' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
    color: type === 'warning' ? 'var(--warning)' : 'var(--secondary)',
    border: `1px solid ${type === 'warning' ? 'rgba(245, 158, 11, 0.5)' : 'rgba(16, 185, 129, 0.5)'}`,
    marginTop: '0.5rem'
  };

  return (
    <div style={badgeStyle} className="animate-fade-in">
      {children}
    </div>
  );
};

export default Badge;
